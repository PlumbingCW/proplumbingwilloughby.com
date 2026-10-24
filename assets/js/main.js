(function(){
  "use strict";
  var d=document,root=d.documentElement;
  root.classList.add("js");
  var toggle=d.getElementById("nav-toggle"),drawer=d.getElementById("mob-drawer"),overlay=d.getElementById("mob-overlay"),closeBtn=d.getElementById("mob-close");
  function setMenu(open){
    if(!drawer||!toggle)return;
    drawer.classList.toggle("open",open);
    if(overlay)overlay.classList.toggle("open",open);
    toggle.setAttribute("aria-expanded",open?"true":"false");
    drawer.setAttribute("aria-hidden",open?"false":"true");
    root.style.overflow=open?"hidden":"";
    if(open&&closeBtn)closeBtn.focus();else if(!open)toggle.focus();
  }
  if(toggle){toggle.addEventListener("click",function(){setMenu(true)});}
  if(closeBtn){closeBtn.addEventListener("click",function(){setMenu(false)});}
  if(overlay){overlay.addEventListener("click",function(){setMenu(false)});}
  d.addEventListener("keydown",function(e){
    if(e.key==="Escape"){
      if(drawer&&drawer.classList.contains("open"))setMenu(false);
      var open=d.querySelectorAll(".has-dd.open");
      for(var i=0;i<open.length;i++){open[i].classList.remove("open");var b=open[i].querySelector(".dd-btn");if(b)b.setAttribute("aria-expanded","false");}
    }
  });
  var mq=window.matchMedia("(min-width:769px)");
  function onMq(){if(mq.matches&&drawer&&drawer.classList.contains("open")){drawer.classList.remove("open");if(overlay)overlay.classList.remove("open");root.style.overflow="";if(toggle)toggle.setAttribute("aria-expanded","false");}}
  if(mq.addEventListener)mq.addEventListener("change",onMq);else if(mq.addListener)mq.addListener(onMq);

  // keyboard/touch support for desktop dropdown buttons
  var ddb=d.querySelectorAll(".dd-btn");
  for(var j=0;j<ddb.length;j++){
    ddb[j].addEventListener("click",function(e){
      var li=this.parentNode,isOpen=li.classList.toggle("open");
      this.setAttribute("aria-expanded",isOpen?"true":"false");
      e.stopPropagation();
    });
  }
  d.addEventListener("click",function(){
    var open=d.querySelectorAll(".has-dd.open");
    for(var i=0;i<open.length;i++){open[i].classList.remove("open");var b=open[i].querySelector(".dd-btn");if(b)b.setAttribute("aria-expanded","false");}
  });

  // FAQ accordion: max-height toggle
  var qs=d.querySelectorAll(".faq-q");
  for(var k=0;k<qs.length;k++){
    qs[k].addEventListener("click",function(){
      var panel=d.getElementById(this.getAttribute("aria-controls"));
      var open=this.getAttribute("aria-expanded")==="true";
      this.setAttribute("aria-expanded",open?"false":"true");
      if(panel)panel.style.maxHeight=open?"0px":panel.scrollHeight+"px";
    });
  }
  window.addEventListener("resize",function(){
    var openq=d.querySelectorAll(".faq-q[aria-expanded='true']");
    for(var i=0;i<openq.length;i++){var p=d.getElementById(openq[i].getAttribute("aria-controls"));if(p)p.style.maxHeight=p.scrollHeight+"px";}
  });

  // hide the desktop floating call button when the footer or map is in view
  var fc=d.getElementById("float-call"),ft=d.querySelector(".mapsec")||d.querySelector(".site-footer");
  if(fc&&ft&&"IntersectionObserver" in window){
    new IntersectionObserver(function(en){fc.classList.toggle("hide",en[0].isIntersecting)},{threshold:0}).observe(ft);
  }
})();
