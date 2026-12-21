export const portraits: [string,string,number][] = [
  ['SHU08067','Lotus in bloom',2],
  ['08','The courtyard',0],
  ['02','A final touch',0],
  ['SHU07748','By the lake',1],
  ['05','Petals and henna',3],
  ['SHU07649','In the garden',2],
  ['12','Morning light',0],
  ['SHU07792','Rose gold',3],
  ['10','Temple roofs',0],
  ['SHU07742','A quiet glance',1],
  ['09','A handful of flowers',0],
  ['SHU08207','Afternoon on the veranda',2],
  ['01','Ivory and gold',0],
  ['SHU07677','Jasmine',2],
  ['07','A small offering',3],
  ['14','Beneath the trees',1]
]
export const samples: [string,string,number][] = [
  ['1519741497674-611481863552','Wedding celebration',0],
  ['1469334031218-e382a71b716b','Fashion in motion',2],
  ['1516589178581-6cd7833ae3b2','Two together',1],
  ['1539109136881-3be0616acf4b','Street style',3],
  ['1542038784456-1ea8e935640e','Photographer tossing a camera in autumn light',3]
]
export function original(id:string){return 'photos/'+id+(id.startsWith('SHU')?'.JPG':'.jpg')}
