import "./App.css";
import Input from "./Components/Input";
import Paragraph from "./Components/Paragraph";
import Title from "./Components/Title";

// რა არის კომპონენტი?
// კომპონენტი არის ჯავასკრიპტის ფუნქცია, რომელიც აბრუნებს JSX კოდს, მისი გამოყენება შეგვიძლია მრავალჯერადად.

function App() {
  let num = 5;
  let arr = [
    { id: 1, name: "kiwi" },
    { id: 2, name: "watermelon" },
    { id: 3, name: "banana" },
  ];
  let str = "This is string!";
  let car = {
    brand: "Porsche",
    model: "911",
  };
  function greeting() {
    return "Hello everyone.";
  }
  return (
    <>
      <Title />
      <Input />
      <Paragraph />
      <p>{num}</p>
      <p>{str}</p>
      <p>{car.brand}</p>
      <p>{greeting()}</p>
      {arr.map((el) => (
        <div key={el.id}>{el.name}</div>
      ))}
    </>
  );
}

export default App;
