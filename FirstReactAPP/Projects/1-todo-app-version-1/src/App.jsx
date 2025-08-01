import Addtodo from "./components/Addtodo";
import Appname from "./components/Appname";
import Todoitem from "./components/Todoitem1";
import Todoitem2 from "./components/Todoitem2";
import "./App.css";
function App() {
  // format on save
  return (
    <center class="todo-content">
      <Appname />

      <div class="container text-center">
        <Addtodo />

        <Todoitem />
        <Todoitem2 />
      </div>
    </center>
  );
}

export default App;
