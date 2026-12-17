$(function(){
  $('#year').text(new Date().getFullYear());
  $('.menu-toggle').on('click',function(){$('.nav-links').toggleClass('open');});
  $('.nav-links a').on('click',function(){$('.nav-links').removeClass('open');$('.nav-links a').removeClass('active');$(this).addClass('active');});
  const track=$('.project-track');
  $('.track-next').on('click',()=>track.animate({scrollLeft:track.scrollLeft()+350},350));
  $('.track-prev').on('click',()=>track.animate({scrollLeft:track.scrollLeft()-350},350));

  // Desktop hero laptop follows the pointer, as in the supplied reference.
  const art=document.getElementById('heroArt');
  const laptop=document.querySelector('.laptop-scene');
  if(art&&laptop&&window.matchMedia('(pointer:fine)').matches){
    art.addEventListener('mousemove',e=>{const r=art.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;laptop.style.transform=`rotateY(${-17+x*18}deg) rotateX(${8-y*14}deg) translate3d(${x*10}px,${y*8}px,0) scale(.82)`;});
    art.addEventListener('mouseleave',()=>{laptop.style.transform='rotateY(-17deg) rotateX(8deg) scale(.82)';});
  }

  // The toolkit section stays pinned while tool tiles reveal around the central character.
  const skills=document.querySelector('.skills-scroll');
  const stage=document.getElementById('toolStage');
  const figure=document.getElementById('developerFigure');
  const tiles=[...document.querySelectorAll('.tool-tile')];
  const progress=document.getElementById('toolProgress');
  const count=document.getElementById('toolCount');
  let lastProgress=-1;
  function updateToolkit(){
    if(!skills||!stage)return;
    const rect=skills.getBoundingClientRect();
    const scrollable=skills.offsetHeight-window.innerHeight;
    const progressValue=Math.max(0,Math.min(1,-rect.top/scrollable));
    const revealed=Math.min(tiles.length,Math.floor(progressValue*tiles.length*1.08));
    if(Math.abs(progressValue-lastProgress)<.003)return;
    lastProgress=progressValue;
    const mobile=window.innerWidth<=620;
    const radiusX=mobile?Math.min(220,window.innerWidth*.39):Math.min(390,window.innerWidth*.36);
    const radiusY=mobile?Math.min(190,window.innerHeight*.29):Math.min(255,window.innerHeight*.31);
    tiles.forEach((tile,index)=>{
      const angle=Math.PI+(index/(tiles.length-1))*Math.PI;
      const x=Math.cos(angle)*radiusX;
      const y=Math.sin(angle)*radiusY;
      tile.style.setProperty('--x',`${x}px`);
      tile.style.setProperty('--y',`${y}px`);
      tile.style.setProperty('--z',`${Math.sin(angle)*45}px`);
      tile.style.setProperty('--tilt',`${(index-4.5)*2.4}deg`);
      tile.classList.toggle('revealed',index<revealed);
      tile.style.transitionDelay=index<revealed?`${(index%3)*45}ms`:'0ms';
    });
    if(figure){
      const turn=-18+progressValue*38;
      const lift=Math.sin(progressValue*Math.PI)*-13;
      figure.style.transform=`translate(-50%,calc(-50% + ${lift}px)) rotateY(${turn}deg) rotateZ(${Math.sin(progressValue*Math.PI*2)*2}deg)`;
    }
    if(progress)progress.style.width=`${progressValue*100}%`;
    if(count)count.textContent=`${String(revealed).padStart(2,'0')} / 10`;
  }
  let ticking=false;
  function requestToolkitUpdate(){if(!ticking){window.requestAnimationFrame(()=>{updateToolkit();ticking=false;});ticking=true;}}
  window.addEventListener('scroll',requestToolkitUpdate,{passive:true});
  window.addEventListener('resize',()=>{lastProgress=-1;updateToolkit();});
  updateToolkit();


  // Reveal the vertically stacked project cards as they enter the viewport.
  const projectCards=document.querySelectorAll('.project-card');
  if('IntersectionObserver' in window){
    const projectObserver=new IntersectionObserver((entries,observer)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },{threshold:0.16});
    projectCards.forEach(card=>projectObserver.observe(card));
  }else{
    projectCards.forEach(card=>card.classList.add('in-view'));
  }

  const sections=$('main section[id]');
  $(window).on('scroll',function(){let current='home';sections.each(function(){if($(window).scrollTop()>=$(this).offset().top-150)current=this.id;});$('.nav-links a').removeClass('active');$('.nav-links a[href="#'+current+'"]').addClass('active');});
});
