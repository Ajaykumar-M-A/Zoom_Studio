import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PGlite } from '@electric-sql/pglite'
import { readFile,readdir } from 'node:fs/promises'

test('Postgres roles, public visibility, admin allow-list and rate limiting',async()=>{
  const db=new PGlite()
  try{
    await db.exec(`
      create role anon;
      create role authenticated;
      create role service_role bypassrls;
      create schema auth;
      create schema storage;
      create table storage.buckets(id text primary key,name text,public boolean,
        file_size_limit bigint,allowed_mime_types text[]);
      create table auth.users(id uuid primary key,email text,email_confirmed_at timestamptz);
      create function auth.uid() returns uuid language sql as
        $$select current_setting('studio.user_id')::uuid$$;
      create function auth.jwt() returns jsonb language sql as
        $$select jsonb_build_object('email',current_setting('studio.email'))$$;
    `)
    const dir='supabase/migrations/'
    for(const file of (await readdir(dir)).sort())await db.exec(await readFile(dir+file,'utf8'))
    await db.exec(`
      insert into auth.users values ('11111111-1111-4111-8111-111111111111','s@example.com',now());
      insert into public.admins select id,email from auth.users;
      insert into public.photos(title,alt_text,public_path,width,height,blur_data_url,published)
      values ('Public','a','a',600,400,'blur',true),('Draft','b','b',500,400,'blur',false);
      set role anon;
    `)
    assert.deepEqual((await db.query('select title from photos')).rows,[{title:'Public'}])
    await assert.rejects(db.query('select master_path from photos'))
    await assert.rejects(db.query('select * from messages'))
    await assert.rejects(db.query("insert into messages(name,email,message,shoot_type) values('a','b','c','d')"))
    await assert.rejects(db.query("select take_attempt('visitor',1)"))
    await db.exec(`reset role; set role authenticated;
      set studio.user_id='11111111-1111-4111-8111-111111111111';
      set studio.email='other@example.com';`)
    await assert.rejects(db.query('select master_path from photos'))
    assert.equal((await db.query('select title from photos')).rows.length,1)
    assert.equal((await db.query('delete from photos')).affectedRows,0)
    await db.exec("set studio.email='s@example.com'")
    assert.equal((await db.query('select title from photos')).rows.length,2)
    assert.equal((await db.query("update photos set published=false")).affectedRows,2)
    await db.exec("select reorder_items('photos',array(select id from photos));")
    await db.exec('reset role; set role service_role;')
    for(const ok of [true,false]){
      assert.deepEqual((await db.query("select take_attempt('visitor',1) as ok")).rows,[{ok}])
    }
    await db.exec('reset role')
    assert.deepEqual((await db.query('select id from storage.buckets where public')).rows,
      [{id:'public-photos'}])
  }finally{await db.close()}
})
