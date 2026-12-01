(() => {
  const launcher = document.getElementById('queenieLauncher');
  const panel = document.getElementById('queeniePanel');
  const close = document.getElementById('queenieClose');
  const newChat = document.getElementById('queenieNew');
  const messages = document.getElementById('queenieMessages');
  const form = document.getElementById('queenieForm');
  const input = document.getElementById('queenieInput');
  const send = document.getElementById('queenieSend');
  const suggestions = document.getElementById('queenieSuggestions');
  let history = [];
  let lastDepartment = null;

  const departments = () => window.queuelessDepartments || [];
  const normalize = value => value.toLowerCase().replace(/[^a-z0-9\s-]/g,' ').replace(/\s+/g,' ').trim();
  const appendMessage = (text, role, extraClass='') => {
    const node=document.createElement('div');
    node.className=`queenie-message ${role} ${extraClass}`.trim();
    node.textContent=text; messages.appendChild(node); messages.scrollTop=messages.scrollHeight; return node;
  };
  function openChat(){panel.classList.add('open');launcher.setAttribute('aria-expanded','true');launcher.style.display='none';input.focus();}
  function closeChat(){panel.classList.remove('open');launcher.style.display='grid';launcher.setAttribute('aria-expanded','false');launcher.focus();}
  function findDepartment(text){
    const n=normalize(text);
    return departments().find(d=>n.includes(normalize(d.name)) || normalize(d.name).split(' ').every(w=>n.includes(w))) || null;
  }
  function replyTo(raw){
    const text=normalize(raw);
    const all=departments();
    const dept=findDepartment(text);
    if(/\b(hi|hello|hey|hai|good morning|good evening)\b/.test(text))
      return "Hey! I'm Queenie 🤖 Welcome to QueueLess. I can help you explore departments, find sample doctor profiles and understand how the token process works. What would you like to know?";
    if(/\b(thank|thanks|thank you)\b/.test(text))
      return "You're welcome! 💗 I'm here whenever you need help with QueueLess.";
    if(/\b(who are you|your name|what are you)\b/.test(text))
      return "I'm Queenie, the QueueLess virtual assistant 🤖 I can guide you around the website using its built-in hospital information.";
    if(/\b(list|all|show).*(department|departments)\b/.test(text) || text==="departments"){
      return "QueueLess currently lists these 28 departments:\n\n"+all.map((d,i)=>`${i+1}. ${d.name}`).join("\n")+"\n\nTell me a department name and I'll show its services and sample doctors.";
    }
    if(dept){
      lastDepartment=dept;
      const docs=(dept.doctors||[]).map(d=>`${d.name} — ${d.qualification}, ${d.speciality}, ${d.experience} years' experience`).join("\n");
      return `${dept.name}\n${dept.description}\n\nServices:\n${(dept.services||[]).map(x=>"• "+x).join("\n")}\n\nSample doctor profiles:\n${docs}\n\nThese are demonstration profiles. Select the department card on the website to view more details.`;
    }
    if(/\b(doctor|doctors|specialist|specialists|who can i see)\b/.test(text) && lastDepartment){
      return `Here are the sample doctors in ${lastDepartment.name}:\n\n${lastDepartment.doctors.map(d=>`• ${d.name} — ${d.qualification}; ${d.experience} years' experience`).join("\n")}\n\nThese profiles are fictional demo data, not confirmed hospital staff or availability.`;
    }
    if(/\b(book|booking|appointment|token|queue)\b/.test(text)){
      return "To continue, choose a department on the website and open its details. Use the booking button to reach the existing login/signup demonstration. This version does not create real appointments, issue live tokens or check a live queue.";
    }
    if(/\b(wait|waiting time|queue position|current token|status)\b/.test(text)){
      return "I can't see live queue records in this offline demo, so I can't verify a token number, queue position or waiting time. Those details would need to be connected to a real hospital database.";
    }
    if(/\b(opening|hours|timing|location|address|contact|phone)\b/.test(text)){
      return "I don't have verified hospital timings, address or contact details in this demo. Please check directly with the hospital for current information.";
    }
    if(/\b(emergency|urgent|chest pain|can't breathe|cannot breathe|severe bleeding)\b/.test(text)){
      return "If this may be a medical emergency, contact your local emergency number or go to the nearest emergency department now. I'm only a website guide and cannot assess symptoms.";
    }
    if(/\b(malayalam|മലയാളം)\b/.test(text)){
      return "എനിക്ക് ഈ ഓഫ്‌ലൈൻ പതിപ്പിൽ പരിമിതമായ സഹായം മാത്രമേ നൽകാൻ കഴിയൂ. വിഭാഗങ്ങളുടെ പേരുകൾ ഇംഗ്ലീഷിൽ അയച്ചാൽ അവയുടെ സേവനങ്ങളും ഡെമോ ഡോക്ടർ വിവരങ്ങളും കാണിച്ചുതരാം.";
    }
    if(/\b(services|treatment|what do they do)\b/.test(text) && lastDepartment){
      return `${lastDepartment.name} services include:\n${lastDepartment.services.map(x=>"• "+x).join("\n")}`;
    }
    return "I can help with QueueLess departments, their services, sample doctor profiles and the basic token-booking process. Try asking “Show all departments”, “Tell me about Cardiology” or “How do I book a token?”\n\nI'm running in offline mode, so I use the website's built-in information rather than a live AI model.";
  }
  function sendMessage(text){
    const message=text.trim(); if(!message) return;
    appendMessage(message,'user'); history.push({role:'user',content:message}); input.value=''; send.disabled=true; input.disabled=true;
    const typing=document.createElement('div'); typing.className='queenie-typing'; typing.textContent='Queenie is thinking…'; messages.appendChild(typing); messages.scrollTop=messages.scrollHeight;
    window.setTimeout(()=>{
      typing.remove();
      const answer=replyTo(message); history.push({role:'assistant',content:answer}); appendMessage(answer,'bot');
      send.disabled=false; input.disabled=false; input.focus();
    },350+Math.min(message.length*8,550));
  }
  launcher.addEventListener('click',openChat); close.addEventListener('click',closeChat);
  newChat.addEventListener('click',()=>{history=[];lastDepartment=null;messages.innerHTML='';appendMessage("Fresh chat! I'm Queenie 🤖 What can I help you with today?",'bot');input.focus();});
  form.addEventListener('submit',e=>{e.preventDefault();sendMessage(input.value);});
  input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit();}});
  suggestions.addEventListener('click',e=>{const b=e.target.closest('button');if(b)sendMessage(b.textContent);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('open'))closeChat();});
})();