import { useState, useCallback } from "react";

const BOOKMARKLET_CODE = `javascript:void(function(){if(window.__bugMode){window.__bugMode.destroy();return}var s=document.createElement('style');s.id='__bug-style';s.textContent='.__bug-highlight{outline:3px solid #ff4444!important;outline-offset:2px!important;position:relative!important}.__bug-flash{animation:__bugFlash .4s ease-out!important}@keyframes __bugFlash{0%{outline-color:#ff4444;outline-width:3px}50%{outline-color:#ff8800;outline-width:6px}100%{outline-color:transparent;outline-width:3px}}.__bug-panel{position:fixed;bottom:16px;right:16px;z-index:2147483647;background:#1a1a1a;color:#e0e0e0;border-radius:12px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;width:380px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 8px 32px rgba(0,0,0,.5)}.__bug-panel *{box-sizing:border-box}.__bug-header{padding:12px 16px;border-bottom:1px solid #333;display:flex;align-items:center;justify-content:space-between;flex-shrink:0}.__bug-header h3{margin:0;font-size:13px;color:#ff4444;font-weight:600;letter-spacing:.5px;text-transform:uppercase}.__bug-status{padding:8px 16px;text-align:center;font-size:12px;transition:all .3s}.__bug-count{background:#ff4444;color:#fff;border-radius:999px;padding:1px 8px;font-size:11px;font-weight:700}.__bug-list{overflow-y:auto;flex:1;max-height:40vh}.__bug-item{padding:10px 16px;border-bottom:1px solid #222;position:relative}.__bug-item:hover{background:#222}.__bug-tag{display:inline-block;background:#333;color:#aaa;padding:1px 6px;border-radius:4px;font-size:10px;margin-right:6px;font-weight:600;text-transform:uppercase}.__bug-sel{color:#666;font-size:11px;word-break:break-all;margin-top:4px}.__bug-note{color:#fff;margin-top:4px}.__bug-rm{position:absolute;top:8px;right:12px;background:none;border:none;color:#666;cursor:pointer;font-size:16px;padding:2px 6px;line-height:1}.__bug-rm:hover{color:#ff4444}.__bug-actions{padding:12px 16px;border-top:1px solid #333;display:flex;gap:8px;flex-shrink:0}.__bug-btn{flex:1;padding:8px;border:none;border-radius:6px;cursor:pointer;font-size:12px;font-weight:600;font-family:inherit}.__bug-btn-copy{background:#ff4444;color:#fff}.__bug-btn-copy:hover{background:#ff5555}.__bug-btn-clear{background:#333;color:#aaa}.__bug-btn-clear:hover{background:#444}.__bug-prompt{position:fixed;z-index:2147483647;background:#1a1a1a;border:2px solid #ff4444;border-radius:8px;padding:8px;display:flex;gap:6px;box-shadow:0 4px 16px rgba(0,0,0,.4)}.__bug-prompt input{background:#111;border:1px solid #333;color:#fff;padding:6px 10px;border-radius:4px;font-size:12px;font-family:inherit;width:220px;outline:none}.__bug-prompt input:focus{border-color:#ff4444}.__bug-prompt button{background:#ff4444;color:#fff;border:none;padding:6px 12px;border-radius:4px;cursor:pointer;font-size:12px;font-weight:600;font-family:inherit}.__bug-marker{position:absolute;z-index:2147483645;pointer-events:none;display:flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:#ff4444;color:#fff;font-size:11px;font-weight:700;font-family:ui-monospace,monospace;box-shadow:0 2px 6px rgba(0,0,0,.3)}.__bug-toast{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:2147483647;background:#22c55e;color:#fff;padding:8px 20px;border-radius:8px;font-family:ui-monospace,monospace;font-size:13px;font-weight:600;opacity:0;transition:opacity .3s;pointer-events:none;box-shadow:0 4px 12px rgba(0,0,0,.3)}';document.head.appendChild(s);var bugs=[],markers=[],active=true,lastHover=null,prompt=null,pendingInfo=null,cursorEls=new Set();var panel=document.createElement('div');panel.className='__bug-panel';var toast=document.createElement('div');toast.className='__bug-toast';document.body.appendChild(toast);function showToast(msg,color){toast.textContent=msg;toast.style.background=color||'#22c55e';toast.style.opacity='1';setTimeout(function(){toast.style.opacity='0'},1800)}function getSelector(el){if(el.id)return'#'+el.id;var path=[];var cur=el;while(cur&&cur!==document.body&&cur!==document.documentElement){var tag=cur.tagName.toLowerCase();if(cur.id){path.unshift('#'+cur.id);break}var cls=cur.getAttribute&&cur.getAttribute('class');var clsArr=cls?cls.split(/\\s+/).filter(function(c){return c&&!c.startsWith('__bug')}).slice(0,2):[];if(clsArr.length)tag+='.'+clsArr.join('.');var parent=cur.parentElement;if(parent){var sibs=Array.from(parent.children).filter(function(c){return c.tagName===cur.tagName});if(sibs.length>1)tag+=':nth-child('+(Array.from(parent.children).indexOf(cur)+1)+')'}path.unshift(tag);cur=cur.parentElement}return path.join(' > ')}function getElInfo(el){var r=el.getBoundingClientRect();return{tag:el.tagName.toLowerCase(),text:(el.textContent||'').trim().substring(0,80),selector:getSelector(el),type:el.type||'',role:el.getAttribute('role')||'',el:el,rect:{top:r.top,left:r.left,width:r.width,height:r.height}}}function repositionMarkers(){markers.forEach(function(m,i){if(!bugs[i]||!bugs[i].el||!bugs[i].el.isConnected)return;var r=bugs[i].el.getBoundingClientRect();m.style.top=(r.top+window.scrollY-11)+'px';m.style.left=(r.left+window.scrollX-11)+'px'})}function addMarker(bug,idx){var r=bug.el.getBoundingClientRect();var m=document.createElement('div');m.className='__bug-marker';m.textContent=idx+1;m.style.top=(r.top+window.scrollY-11)+'px';m.style.left=(r.left+window.scrollX-11)+'px';document.body.appendChild(m);return m}function updateMarkers(){markers.forEach(function(m,i){m.textContent=i+1});repositionMarkers()}window.addEventListener('scroll',repositionMarkers,true);window.addEventListener('resize',repositionMarkers);function render(){var statusMsg=active?'<div class="__bug-status" style="color:#22c55e;background:#0d1a0d">\\u2713 ACTIVE \\u2014 click any element</div>':'<div class="__bug-status" style="color:#ff4444;background:#1a0d0d">\\u23f8 PAUSED</div>';var list=bugs.map(function(b,i){return'<div class="__bug-item"><button class="__bug-rm" data-i="'+i+'">&times;</button><span class="__bug-tag">#'+(i+1)+' '+b.tag+(b.type?' ['+b.type+']':'')+'</span>'+(b.text?'<span style="color:#888;font-size:11px">'+b.text.substring(0,40)+(b.text.length>40?'\\u2026':'')+'</span>':'')+'<div class="__bug-sel">'+b.selector+'</div>'+(b.note?'<div class="__bug-note">\\u2192 '+b.note+'</div>':'')+'</div>'}).join('');panel.innerHTML='<div class="__bug-header"><h3>\\ud83d\\udc1b Bug Reporter</h3><div style="display:flex;gap:8px;align-items:center">'+(bugs.length?'<span class="__bug-count">'+bugs.length+'</span>':'')+'<button onclick="window.__bugMode.toggle()" style="background:none;border:1px solid #444;color:#aaa;border-radius:4px;padding:2px 8px;font-size:11px;cursor:pointer;font-family:inherit">'+(active?'Pause':'Resume')+'</button></div></div>'+statusMsg+'<div class="__bug-list">'+(list||'<div style="padding:20px;text-align:center;color:#666">No bugs reported yet</div>')+'</div>'+(bugs.length?'<div class="__bug-actions"><button class="__bug-btn __bug-btn-copy">\\ud83d\\udccb Copy Report</button><button class="__bug-btn __bug-btn-clear">Clear All</button></div>':'');panel.querySelectorAll('.__bug-rm').forEach(function(btn){btn.onclick=function(e){e.stopPropagation();var idx=parseInt(this.dataset.i);if(markers[idx]&&markers[idx].parentNode)markers[idx].parentNode.removeChild(markers[idx]);bugs.splice(idx,1);markers.splice(idx,1);updateMarkers();render();showToast('Bug removed','#666')}});var copyBtn=panel.querySelector('.__bug-btn-copy');if(copyBtn)copyBtn.onclick=function(){var url=window.location.href;var txt='Page: '+url+'\\n\\n'+bugs.map(function(b,i){return'Bug '+(i+1)+':\\n  Element: <'+b.tag+'>'+(b.type?' type='+b.type:'')+'\\n  Selector: '+b.selector+(b.text?'\\n  Text: "'+b.text+'"':'')+'\\n  Issue: '+b.note}).join('\\n\\n');navigator.clipboard.writeText(txt).then(function(){showToast('\\u2713 Report copied! Paste in Claude.','#22c55e');copyBtn.textContent='\\u2713 Copied!';setTimeout(function(){copyBtn.textContent='\\ud83d\\udccb Copy Report'},2000)})};var clearBtn=panel.querySelector('.__bug-btn-clear');if(clearBtn)clearBtn.onclick=function(){bugs=[];markers.forEach(function(m){if(m.parentNode)m.parentNode.removeChild(m)});markers=[];render();showToast('All bugs cleared','#666')}}function isBugEl(el){var c=el;while(c){var cn=c.getAttribute?c.getAttribute('class'):'';if(cn&&typeof cn==='string'&&cn.indexOf('__bug')!==-1)return true;c=c.parentElement}return false}function dismissPrompt(){if(prompt&&prompt.parentNode){prompt.parentNode.removeChild(prompt);prompt=null;pendingInfo=null}}function onHover(e){if(!active)return;var el=e.target;if(isBugEl(el))return;if(lastHover&&lastHover!==el){lastHover.classList.remove('__bug-highlight');lastHover.style.cursor='';cursorEls.delete(lastHover)}el.classList.add('__bug-highlight');el.style.cursor='crosshair';cursorEls.add(el);lastHover=el}function onLeave(e){var el=e.target;if(el){el.classList.remove('__bug-highlight');el.style.cursor='';cursorEls.delete(el)}if(lastHover===el){lastHover=null}}function onClick(e){if(!active)return;var el=e.target;if(isBugEl(el))return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();dismissPrompt();el.classList.remove('__bug-highlight');el.classList.add('__bug-flash');setTimeout(function(){el.classList.remove('__bug-flash')},400);var info=getElInfo(el);prompt=document.createElement('div');prompt.className='__bug-prompt';var py=Math.min(e.clientY+10,window.innerHeight-60);var px=Math.min(e.clientX+10,window.innerWidth-320);prompt.style.top=py+'px';prompt.style.left=px+'px';prompt.innerHTML='<input placeholder="What\\'s wrong with this element?" autofocus><button>\\u2713 Add</button>';document.body.appendChild(prompt);pendingInfo=info;var inp=prompt.querySelector('input');setTimeout(function(){inp.focus()},50);function submit(){info.note=inp.value||'(no description)';bugs.push(info);markers.push(addMarker(info,bugs.length-1));dismissPrompt();render();showToast('\\u2713 Bug #'+bugs.length+' registered','#22c55e')}inp.onkeydown=function(ev){if(ev.key==='Enter')submit();if(ev.key==='Escape'){dismissPrompt();showToast('Cancelled','#666')}};prompt.querySelector('button').onclick=submit}function onKeyDown(e){if(e.key==='Escape')dismissPrompt()}document.addEventListener('mouseover',onHover,true);document.addEventListener('mouseout',onLeave,true);document.addEventListener('click',onClick,true);document.addEventListener('keydown',onKeyDown,true);document.body.appendChild(panel);render();showToast('\\ud83d\\udc1b Bug Mode ON \\u2014 click any element','#ff4444');window.__bugMode={destroy:function(){active=false;showToast=function(){};document.removeEventListener('mouseover',onHover,true);document.removeEventListener('mouseout',onLeave,true);document.removeEventListener('click',onClick,true);document.removeEventListener('keydown',onKeyDown,true);window.removeEventListener('scroll',repositionMarkers,true);window.removeEventListener('resize',repositionMarkers);panel.remove();toast.remove();dismissPrompt();var st=document.getElementById('__bug-style');if(st)st.remove();markers.forEach(function(m){if(m.parentNode)m.parentNode.removeChild(m)});document.querySelectorAll('.__bug-highlight,.__bug-flash').forEach(function(e){e.classList.remove('__bug-highlight','__bug-flash')});cursorEls.forEach(function(el){el.style.cursor=''});cursorEls.clear();delete window.__bugMode},toggle:function(){active=!active;if(!active){dismissPrompt();if(lastHover){lastHover.classList.remove('__bug-highlight');lastHover.style.cursor='';cursorEls.delete(lastHover);lastHover=null}}render();showToast(active?'\\ud83d\\udc1b Resumed':'\\u23f8 Paused',active?'#22c55e':'#ff4444')}}})()`;

export default function BugReporterGuide() {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("setup");

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(BOOKMARKLET_CODE).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      color: "#e0e0e0",
      fontFamily: "'JetBrains Mono', 'SF Mono', 'Fira Code', ui-monospace, monospace",
      padding: "32px 24px",
    }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: 28 }}>🐛</span>
            <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: "#ff4444", letterSpacing: "-0.5px" }}>
              Bug Reporter v2.1
            </h1>
          </div>
          <p style={{ margin: 0, color: "#666", fontSize: 13, lineHeight: 1.6 }}>
            Point-and-click bug annotations with visual feedback. Works in Brave, Chrome, Firefox, Edge.
          </p>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex", gap: 2, marginBottom: 24,
          background: "#151515", borderRadius: 8, padding: 3,
        }}>
          {["setup", "changes", "demo"].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              flex: 1, padding: "10px 16px", border: "none", borderRadius: 6,
              background: activeTab === tab ? "#ff4444" : "transparent",
              color: activeTab === tab ? "#fff" : "#666",
              fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
              textTransform: "uppercase", letterSpacing: "0.5px", transition: "all 0.2s",
            }}>
              {tab === "setup" ? "① Install" : tab === "changes" ? "② What's New" : "③ Report"}
            </button>
          ))}
        </div>

        {/* Setup Tab */}
        {activeTab === "setup" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{
              background: "#1a1510", borderRadius: 10, padding: 20,
              border: "1px solid #332a10",
            }}>
              <h3 style={{ margin: "0 0 12px", fontSize: 14, color: "#bb9944" }}>
                🦁 Brave / Chromium Setup
              </h3>
              <p style={{ margin: "0 0 12px", color: "#aa8833", fontSize: 13, lineHeight: 1.6 }}>
                Brave blocks pasting <code style={{ background: "#2a2010", padding: "1px 6px", borderRadius: 3 }}>javascript:</code> into the address bar. Use this method instead:
              </p>
              <ol style={{ margin: 0, padding: "0 0 0 20px", color: "#999", fontSize: 13, lineHeight: 2.2 }}>
                <li>Open Bookmark Manager: <code style={{ background: "#222", padding: "1px 6px", borderRadius: 3, color: "#ccc" }}>Ctrl+Shift+O</code> (or <code style={{ background: "#222", padding: "1px 6px", borderRadius: 3, color: "#ccc" }}>⌘+Shift+O</code> on Mac)</li>
                <li>Click the <strong style={{ color: "#fff" }}>⋮ menu → Add new bookmark</strong></li>
                <li>Name: <span style={{ color: "#ff4444" }}>🐛 Bug Mode</span></li>
                <li>URL: <strong style={{ color: "#fff" }}>paste the code below</strong></li>
                <li>Save → it appears in your bookmarks bar</li>
              </ol>
            </div>

            <div style={{
              background: "#151515", borderRadius: 10, padding: 24,
              border: "1px solid #222",
            }}>
              <div style={{
                display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12,
              }}>
                <h3 style={{ margin: 0, fontSize: 14, color: "#ff4444" }}>Bookmarklet Code</h3>
                <button onClick={handleCopy} style={{
                  background: copied ? "#22c55e" : "#ff4444", color: "#fff", border: "none",
                  borderRadius: 6, padding: "8px 20px", fontSize: 12, fontWeight: 600,
                  cursor: "pointer", fontFamily: "inherit", transition: "background 0.2s",
                  minWidth: 100,
                }}>
                  {copied ? "✓ Copied!" : "Copy Code"}
                </button>
              </div>
              <pre style={{
                margin: 0, background: "#0d0d0d", borderRadius: 8, padding: 14, border: "1px solid #1a1a1a",
                fontSize: 10, color: "#555", overflowX: "auto", maxHeight: 80,
                lineHeight: 1.4, wordBreak: "break-all", whiteSpace: "pre-wrap",
              }}>
                {BOOKMARKLET_CODE}
              </pre>
            </div>

            <div style={{
              background: "#151515", borderRadius: 10, padding: 20,
              border: "1px solid #222",
            }}>
              <h3 style={{ margin: "0 0 8px", fontSize: 14, color: "#888" }}>
                Alternative: DevTools Console
              </h3>
              <p style={{ margin: 0, color: "#666", fontSize: 13, lineHeight: 1.6 }}>
                Open DevTools (<code style={{ background: "#222", padding: "1px 6px", borderRadius: 3, color: "#aaa" }}>F12</code>) → Console → paste the code without the <code style={{ background: "#222", padding: "1px 6px", borderRadius: 3, color: "#aaa" }}>javascript:</code> prefix → Enter.
              </p>
            </div>
          </div>
        )}

        {/* What's New Tab */}
        {activeTab === "changes" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              {
                icon: "🎯",
                title: "Clicks actually register now",
                desc: "Previous prompt is dismissed before opening a new one — no more swallowed clicks when rapidly annotating multiple elements.",
                color: "#22c55e",
              },
              {
                icon: "📌",
                title: "Markers follow elements on scroll",
                desc: "Markers reposition on scroll and resize using live getBoundingClientRect — they stay pinned to their elements.",
                color: "#22c55e",
              },
              {
                icon: "🧹",
                title: "Cursor cleanup on destroy",
                desc: "All inline crosshair cursors are tracked in a Set and cleaned up when Bug Mode is deactivated or destroyed.",
                color: "#22c55e",
              },
              {
                icon: "🔧",
                title: "SVG-safe element detection",
                desc: "Uses getAttribute('class') instead of .className — works correctly with SVG elements that have SVGAnimatedString.",
                color: "#22c55e",
              },
              {
                icon: "🔔",
                title: "Toast notifications",
                desc: "Green toast pops up at the top: \"✓ Bug #3 registered\" every time you annotate. You'll always know it worked.",
                color: "#22c55e",
              },
              {
                icon: "💥",
                title: "Flash animation on select",
                desc: "Clicked elements flash orange briefly so you see exactly which element was captured.",
                color: "#ff8800",
              },
              {
                icon: "⌨️",
                title: "Global Escape key dismisses prompt",
                desc: "Press Escape anywhere to cancel the current annotation prompt — not just when the input is focused.",
                color: "#4488ff",
              },
              {
                icon: "🔗",
                title: "Page URL in report",
                desc: "Copied report now includes the page URL at the top — so Claude knows which page you're on.",
                color: "#4488ff",
              },
            ].map(({ icon, title, desc, color }) => (
              <div key={title} style={{
                display: "flex", gap: 14, background: "#151515", borderRadius: 10,
                padding: 18, border: "1px solid #222",
              }}>
                <span style={{ fontSize: 20, flexShrink: 0 }}>{icon}</span>
                <div>
                  <h4 style={{ margin: "0 0 4px", fontSize: 13, color }}>{title}</h4>
                  <p style={{ margin: 0, color: "#888", fontSize: 12, lineHeight: 1.5 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Report Tab */}
        {activeTab === "demo" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{
              background: "#151515", borderRadius: 10, padding: 24, border: "1px solid #222",
            }}>
              <h3 style={{ margin: "0 0 16px", fontSize: 14, color: "#ff4444" }}>
                What you paste into Claude
              </h3>
              <pre style={{
                margin: 0, background: "#0d0d0d", borderRadius: 8, padding: 16,
                fontSize: 12, color: "#ccc", lineHeight: 1.8, overflowX: "auto",
                border: "1px solid #1a1a1a",
              }}>
{`Page: https://mysite.com/checkout

Bug 1:
  Element: <button> type=submit
  Selector: form.checkout > button.submit-btn
  Text: "Place Order"
  Issue: Does nothing when clicked

Bug 2:
  Element: <span>
  Selector: #cart-total > span.price
  Text: "€0.00"
  Issue: Shows wrong total, should be €47.50

Bug 3:
  Element: <div>
  Selector: .product-card:nth-child(3) > div.desc
  Text: "Lorem ipsum dolor sit amet..."
  Issue: Still has placeholder text`}
              </pre>
            </div>

            <div style={{
              background: "#0d1a0d", borderRadius: 10, padding: 20, border: "1px solid #1a331a",
            }}>
              <p style={{ margin: 0, color: "#6b6", fontSize: 13, lineHeight: 1.7 }}>
                <strong>Workflow:</strong> Paste this + mention your framework (e.g. "Next.js app" or "plain HTML"). Claude maps the selectors to your source code and proposes targeted fixes. If using Claude in Chrome, Claude can also read the live page to cross-reference.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
