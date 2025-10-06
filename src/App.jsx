import { useState } from 'react';
import './App.css'
import { produce } from 'immer';
import clsx from 'clsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import { MyButton } from './components/MyButton';
// import {Fragment} from 'react';

const initialState = [
    {id:1, text: 'fare la spesa', done: true},
    {id:2, text: 'andare in palestra', done: false},
    {id:3, text: 'giocare', done: false},
    {id:4, text: 'dormire', done: false},
    {id:5, text: 'mangiare', done: false},
    {id:6, text: 'sistemare il salotto', done: true},
    {id:7, text: 'spostare macchina', done: false},
  ]


function App() {

  // const tmp = useState(42);
  const [count, setCount] = useState(42);

  const variabile = "prova testo variabile";

  function clickHandler() {
    setCount(count + 1);
    console.log("click", count);
  }

  const [todos, setTodos] = useState(initialState);


  console.log('todo', todos);

  function tmp() {
    const pippo = produce(todos, draft => {
      draft.pop();
    });
    setTodos(pippo);
    console.log('same', pippo === todos);
  }

  function rmvItem(id) {
    console.log('delete todo', id);

    // METODO 1 CON FILTER
    // setTodos(todos.filter(t => t.id !== id));
    
    // METODO 2 CON INDEX DELL'ARRAY
    const index = todos.findIndex(t => t.id === id);

    setTodos(produce(todos, draft => {
      draft.splice(index, 1);
    }));
  }

  function toggleItem(id) {
    const index = todos.findIndex(t => t.id === id);

    setTodos(produce(todos, draft => {
      draft[index].done = !draft[index].done;
    }));
  }

  function todoStyle(td) {
    // METODO 1 CON LIBRERIA CLSX
    return clsx({'todo' : true, 'done' : td.done});

    // METODO 2 CON FUNZIONE
    // let res = 'todo';
    // if(td.done) {
    //   res += ' done';
    // }
    // return res;
  }

  // METODO 3 CON METODO FILTER
  // function todoStyle(td) {
  //   return['todo'. td.done ? 'done' : null].filter(x => !!x).join(' ');
  // }

    return (
    // <Fragment>
    <>
      <button className='btn btn-primary' onClick={clickHandler}>
        <i className="fa fa-bed"></i>
        click me</button>
      <button onClick={tmp}>
        <i className="fa fa-bullhorn"></i>
        pop element</button>
      <h1 className={count % 2 === 0 ? 'pippo' : 'pluto'}>ciao a tutti!</h1>
      <h2>{variabile} {15 + 18}</h2>
      <h3>{count}</h3>

      <ul>
        {todos.map((t) => 
          
            <li key={t.id}>
              <MyButton label = "Delete" level = {4} icon = "fa-bed" clickHandler={() => rmvItem(t.id)}/>
              <MyButton label = "Done" level = {3} icon = "fa-bed" clickHandler={() => toggleItem(t.id)}/>
              <span className={todoStyle(t)}>{t.text}</span>
              <button className='remove-btn' id={'remove' + t.id} onClick={() => rmvItem(t.id)}>
                <i className="fa fa-trash"></i></button> 
              {/* <button className='done-btn' id={'done' + t.id} onClick={() => toggleItem(t.id)}>{t.done ? 'undone' : 'done'}</button> */}
              <button className='done-btn' id={'done' + t.id} onClick={() => toggleItem(t.id)}>
                <i className={clsx('fa', t.done ? 'fa-times' : 'fa-check')}></i>
              </button>
            </li> 
          )}
      </ul>
    </>
    // <Fragment/>
  )
}


export default App