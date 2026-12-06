/* Standalone iPad build: the child's name lives only on this device, never in the published files.
   The build replaces the name in the source with {KID} / {kid}; this swaps it back on screen and in speech. */
var KIDNAME=(function(){try{return localStorage.getItem('kid-name')||'Star'}catch(e){return 'Star'}})();
function kidify(s){return typeof s==='string'&&s.indexOf('{')>-1?s.split('{KID}').join(KIDNAME).split('{kid}').join(KIDNAME.toLowerCase()):s}
(function(){
 try{delete window.claude}catch(e){}try{window.claude=undefined}catch(e){}
 var U=window.SpeechSynthesisUtterance;
 if(U){var P=function(t){var u=new U(kidify(t));return u};P.prototype=U.prototype;window.SpeechSynthesisUtterance=P;
  var d=Object.getOwnPropertyDescriptor(U.prototype,'text');if(d&&d.set){Object.defineProperty(U.prototype,'text',{get:d.get,set:function(v){d.set.call(this,kidify(v))},configurable:true})}}
 var A=['aria-label','title','alt','placeholder'];
 function fixNode(n){if(n.nodeType===3){if(n.data.indexOf('{')>-1){var k=kidify(n.data);if(k!==n.data)n.data=k}return}
  if(n.nodeType!==1)return;for(var i=0;i<A.length;i++){var v=n.getAttribute&&n.getAttribute(A[i]);if(v&&v.indexOf('{')>-1)n.setAttribute(A[i],kidify(v))}
  if(n.tagName==='SCRIPT'||n.tagName==='STYLE')return;var w=document.createTreeWalker(n,5),c;while(c=w.nextNode()){if(c.nodeType===3){if(c.data.indexOf('{')>-1){var k2=kidify(c.data);if(k2!==c.data)c.data=k2}}else for(var j=0;j<A.length;j++){var v2=c.getAttribute(A[j]);if(v2&&v2.indexOf('{')>-1)c.setAttribute(A[j],kidify(v2))}}}
 window.__kidFix=fixNode;
 new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='characterData')fixNode(m.target);else if(m.type==='attributes')fixNode(m.target);else for(var j=0;j<m.addedNodes.length;j++)fixNode(m.addedNodes[j])}})
  .observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:A});
 document.addEventListener('DOMContentLoaded',function(){fixNode(document.body);document.title=kidify(document.title)});
})();
