// ------------------ ESTRUCTURAS ------------------
// Lista simple
class LNode{constructor(d){this.d=d;this.next=null}}
class LinkedList{
  constructor(){this.head=null}
  add(d){const n=new LNode(d); if(!this.head){this.head=n;return} let a=this.head; while(a.next)a=a.next; a.next=n}
  toArray(){const out=[]; let a=this.head; while(a){out.push(a.d); a=a.next} return out}
  clear(){this.head=null}
}

// Lista doble
class DNode{constructor(d){this.d=d;this.next=null;this.prev=null}}
class DoublyLinkedList{
  constructor(){this.head=null;this.tail=null}
  add(d){const n=new DNode(d); if(!this.head){this.head=this.tail=n;return} this.tail.next=n; n.prev=this.tail; this.tail=n}
  toArray(){const out=[]; let a=this.head; while(a){out.push(a.d); a=a.next} return out}
  toArrayReverse(){const out=[]; let a=this.tail; while(a){out.push(a.d); a=a.prev} return out}
  clear(){this.head=this.tail=null}
}

// Pila
class Stack{constructor(){this.items=[]} push(x){this.items.push(x)} pop(){return this.items.length?this.items.pop():null} toArray(){return [...this.items]} clear(){this.items=[]}}

// Cola
class Queue{constructor(){this.items=[]} enqueue(x){this.items.push(x)} dequeue(){return this.items.length?this.items.shift():null} toArray(){return [...this.items]} clear(){this.items=[]}}

// BST (árbol binario de búsqueda)
class TNode{constructor(v){this.v=v;this.l=null;this.r=null}}
class BST{
  constructor(){this.root=null}
  insert(v){v = Number(v); if(Number.isNaN(v)) throw 'Número inválido'; if(this.root===null){this.root=new TNode(v);return} this._ins(this.root,v)}
  _ins(node,v){ if(v < node.v){ if(!node.l) node.l=new TNode(v); else this._ins(node.l,v) } else { if(!node.r) node.r=new TNode(v); else this._ins(node.r,v) } }
  _pre(n,out){ if(!n) return; out.push(n.v); this._pre(n.l,out); this._pre(n.r,out) }
  _in(n,out){ if(!n) return; this._in(n.l,out); out.push(n.v); this._in(n.r,out) }
  _post(n,out){ if(!n) return; this._post(n.l,out); this._post(n.r,out); out.push(n.v) }
  pre(){const o=[]; this._pre(this.root,o); return o}
  ino(){const o=[]; this._in(this.root,o); return o}
  post(){const o=[]; this._post(this.root,o); return o}
  clear(){this.root=null}
}

// Instancias globales (persisten mientras no recargues)
const ll = new LinkedList(), dll = new DoublyLinkedList(), st = new Stack(), qu = new Queue(), bst = new BST();

// ------------------ UI DINÁMICA ------------------
function mostrar(id){
  const panel = document.getElementById('panel');
  panel.innerHTML = '';
  if(id==='listaSimple') renderListaSimple(panel);
  if(id==='listaDoble') renderListaDoble(panel);
  if(id==='pila') renderPila(panel);
  if(id==='cola') renderCola(panel);
  if(id==='arbol') renderArbol(panel);
}

// ---------- Lista Simple ----------
function renderListaSimple(parent){
  parent.innerHTML = `
    <div class="panel">
      <h2>Lista Enlazada Simple</h2>
      <div class="input-row">
        <input id="ls-value" placeholder="Valor (texto)" />
        <button class="primary" id="ls-add">Agregar</button>
      </div>
      <div class="controls">
        <button id="ls-show">Actualizar vista</button>
        <button id="ls-clear">Vaciar</button>
      </div>
      <p class="small">Lista simple: nodos con referencia al siguiente.</p>
      <pre id="ls-view">(vacío)</pre>
      <div class="back"><button onclick="document.getElementById('panel').innerHTML=''">Volver</button></div>
    </div>
  `;
  document.getElementById('ls-add').addEventListener('click', ()=>{ const v=document.getElementById('ls-value').value.trim(); if(!v) return alert('Ingresa valor'); ll.add(v); document.getElementById('ls-value').value=''; updateLS() })
  document.getElementById('ls-show').addEventListener('click', updateLS)
  document.getElementById('ls-clear').addEventListener('click', ()=>{ ll.clear(); updateLS() })
  function updateLS(){ const arr=ll.toArray(); document.getElementById('ls-view').textContent = arr.length? arr.join(' -> ') + ' -> None' : '(vacío)'}
  updateLS()
}

// ---------- Lista Doble ----------
function renderListaDoble(parent){
  parent.innerHTML = `
    <div class="panel">
      <h2>Lista Doblemente Enlazada</h2>
      <div class="input-row">
        <input id="ld-value" placeholder="Valor (texto)" />
        <button class="primary" id="ld-add">Agregar</button>
      </div>
      <div class="controls">
        <button id="ld-show">Actualizar vista</button>
        <button id="ld-clear">Vaciar</button>
      </div>
      <p class="small">Lista doble: enlaces adelante y atrás.</p>
      <pre id="ld-view">(vacío)</pre>
      <pre id="ld-view-rev" style="margin-top:6px">(vacío)</pre>
      <div class="back"><button onclick="document.getElementById('panel').innerHTML=''">Volver</button></div>
    </div>
  `;
  document.getElementById('ld-add').addEventListener('click', ()=>{ const v=document.getElementById('ld-value').value.trim(); if(!v) return alert('Ingresa valor'); dll.add(v); document.getElementById('ld-value').value=''; updateLD() })
  document.getElementById('ld-show').addEventListener('click', updateLD)
  document.getElementById('ld-clear').addEventListener('click', ()=>{ dll.clear(); updateLD() })
  function updateLD(){ const a=dll.toArray(), b=dll.toArrayReverse(); document.getElementById('ld-view').textContent = a.length? a.join(' -> ') + ' -> None' : '(vacío)'; document.getElementById('ld-view-rev').textContent = b.length? b.join(' -> ') + ' -> None' : '(vacío)'}
  updateLD()
}

// ---------- Pila ----------
function renderPila(parent){
  parent.innerHTML = `
    <div class="panel">
      <h2>Pila (LIFO)</h2>
      <div class="input-row">
        <input id="st-value" placeholder="Valor" />
        <button class="primary" id="st-push">Apilar</button>
      </div>
      <div class="controls">
        <button id="st-pop">Desapilar</button>
        <button id="st-show">Actualizar vista</button>
      </div>
      <p class="small">Pila — último en entrar, primero en salir.</p>
      <pre id="st-view">(vacío)</pre>
      <div class="back"><button onclick="document.getElementById('panel').innerHTML=''">Volver</button></div>
    </div>
  `;
  document.getElementById('st-push').addEventListener('click', ()=>{ const v=document.getElementById('st-value').value.trim(); if(!v) return alert('Ingresa valor'); st.push(v); document.getElementById('st-value').value=''; updateST() })
  document.getElementById('st-pop').addEventListener('click', ()=>{ const r=st.pop(); alert(r===null? 'La pila está vacía.' : 'Se desapiló: '+r); updateST() })
  document.getElementById('st-show').addEventListener('click', updateST)
  function updateST(){ const a=st.toArray(); document.getElementById('st-view').textContent = a.length? a.join('\n') : '(vacío)'}
  updateST()
}

// ---------- Cola ----------
function renderCola(parent){
  parent.innerHTML = `
    <div class="panel">
      <h2>Cola (FIFO)</h2>
      <div class="input-row">
        <input id="qu-value" placeholder="Valor" />
        <button class="primary" id="qu-enq">Encolar</button>
      </div>
      <div class="controls">
        <button id="qu-deq">Desencolar</button>
        <button id="qu-show">Actualizar</button>
      </div>
      <p class="small">Cola — primero en entrar, primero en salir.</p>
      <pre id="qu-view">(vacío)</pre>
      <div class="back"><button onclick="document.getElementById('panel').innerHTML=''">Volver</button></div>
    </div>
  `;
  document.getElementById('qu-enq').addEventListener('click', ()=>{ const v=document.getElementById('qu-value').value.trim(); if(!v) return alert('Ingresa valor'); qu.enqueue(v); document.getElementById('qu-value').value=''; updateQU() })
  document.getElementById('qu-deq').addEventListener('click', ()=>{ const r=qu.dequeue(); alert(r===null? 'La cola está vacía.' : 'Se desencoló: '+r); updateQU() })
  document.getElementById('qu-show').addEventListener('click', updateQU)
  function updateQU(){ const a=qu.toArray(); document.getElementById('qu-view').textContent = a.length? a.join(' <- ') : '(vacío)'}
  updateQU()
}

// ---------- Árbol Binario (con Pre/In/Post funcionales) ----------
function renderArbol(parent){
  parent.innerHTML = `
    <div class="panel">
      <h2>Árbol Binario de Búsqueda</h2>
      <div class="input-row">
        <input id="tr-value" type="number" placeholder="Valor numérico" />
        <button class="primary" id="tr-add">Insertar</button>
      </div>
      <div class="controls">
        <button id="tr-pre">Preorden</button>
        <button id="tr-in">Inorden</button>
        <button id="tr-post">Postorden</button>
      </div>
      <p class="small">Inserta valores numéricos y visualiza los recorridos.</p>
      <pre id="tr-view">Pre: (vacío)\nIn: (vacío)\nPost: (vacío)</pre>
      <div class="back"><button onclick="document.getElementById('panel').innerHTML=''">Volver</button></div>
    </div>
  `;
  // insertar
  document.getElementById('tr-add').addEventListener('click', ()=>{
    const v = document.getElementById('tr-value').value.trim();
    if(v === '') return alert('Ingresa valor numérico');
    try{
      bst.insert(v);
      document.getElementById('tr-value').value = '';
      updateTR();
    }catch(e){
      alert(e);
    }
  });
  // recorridos
  document.getElementById('tr-pre').addEventListener('click', ()=> {
    const r = bst.pre();
    document.getElementById('tr-view').textContent = 'Pre: ' + (r.length? r.join(' -> ') : '(vacío)');
  });
  document.getElementById('tr-in').addEventListener('click', ()=> {
    const r = bst.ino();
    document.getElementById('tr-view').textContent = 'In: ' + (r.length? r.join(' -> ') : '(vacío)');
  });
  document.getElementById('tr-post').addEventListener('click', ()=> {
    const r = bst.post();
    document.getElementById('tr-view').textContent = 'Post: ' + (r.length? r.join(' -> ') : '(vacío)');
  });
  function updateTR(){
    const p = bst.pre(), i = bst.ino(), o = bst.post();
    document.getElementById('tr-view').textContent =
      'Pre: ' + (p.length? p.join(' -> '): '(vacío)') + '\n' +
      'In: '  + (i.length? i.join(' -> '): '(vacío)') + '\n' +
      'Post: ' + (o.length? o.join(' -> '): '(vacío)');
  }
  updateTR();
}

// ------------------------------------------------
// FIN del script
// ------------------------------------------------
