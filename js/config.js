window.OrbitConfig = (() => {
  const colors = {bg:'#060a12',panel:'#0a121c',gray:'#546874',white:'#e2eef4',green:'#78ffaa',amber:'#ffb040',cyan:'#5acdeb',pink:'#e870c4',lime:'#c4e85c',coral:'#ff545c',violet:'#be8cff',blue:'#d2f0ff'};
  const enemies = {
    1:{name:'DRON',r:20,hp:20,contact:12,damage:6,points:100,color:colors.cyan,speed:230,interval:2.6,bullet:260,aim:false,A:40,B:.012,C:Math.PI/6,D:140},
    2:{name:'CENTINELA',r:28,hp:40,contact:20,damage:10,points:250,color:colors.pink,speed:150,interval:2.6,bullet:290,aim:true,A:70,B:.007,C:Math.PI/3,D:255},
    3:{name:'ACECHADOR',r:34,hp:60,contact:30,damage:15,points:400,color:colors.lime,speed:165,interval:2.2,bullet:330,aim:true,A:170,B:.016,C:Math.PI/2,D:370},
    4:{name:'EL FARO',r:78,hp:600,contact:60,damage:20,points:3000,color:colors.coral,speed:110,interval:1.4,bullet:320,aim:true,A:55,B:.004,C:2*Math.PI/3,D:190}
  };
  const weapons = {basic:{name:'Básica',damage:1,color:colors.blue,cool:0},parabolic:{name:'Parabólica',damage:10,color:colors.amber,cool:.6},ellipse:{name:'Elíptica',damage:20,color:colors.violet,cool:1.6}};
  const train=(type,side,start,count,spacing)=>Array.from({length:count},(_,i)=>[start+spacing*i,type,side]);
  const waves=[
    {name:'OLEADA 1',detail:'Ecos en el sector',queue:[...train(1,'left',1,5,.8),...train(1,'right',6,4,.8)]},
    {name:'OLEADA 2',detail:'Centinelas en formación',queue:[...train(1,'left',1,4,.8),...train(2,'right',2,2,1.8),...train(2,'left',8,2,1.8),...train(1,'right',10,3,.8)]},
    {name:'OLEADA 3',detail:'Acechadores detectados',queue:[...train(3,'left',1,2,1.6),...train(1,'right',2,4,.8),...train(2,'left',6,2,1.8),...train(3,'right',9,2,1.6),...train(1,'left',13,3,.8)]},
    {name:'FASE FINAL',detail:'La fuente de la señal: EL FARO',queue:[[.5,4,'right'],...train(1,'left',3,3,.8),...train(2,'right',10,2,1.8),...train(1,'left',18,3,.8)]}
  ];
  waves.forEach(w=>w.queue.sort((a,b)=>a[0]-b[0]));
  return {width:1280,height:720,top:50,bottom:648,maxIntegrity:60,colors,enemies,weapons,waves};
})();
