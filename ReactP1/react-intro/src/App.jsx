// jsx under the hood is compiled into JS (Babel)

// this is like a hello function, called as many times as needed
const Hello = (props) => {
  console.log(props);
  const now = new Date();

  return (
    <div>
      <p>
        Hello {props.name}, it is currently: {now.toString()}
      </p>
    </div>
  );
};

const Footer = () => {
  return (
    <div>
      Greetings app made by <a href="https://github.com/skoyam">skoyam</a>
    </div>
  );
};

const App = () => {
  const name = 'Sparsh';

  return (
    // need one root element (div in this case), but can array of components or empty element
    <>
      <h1>Greetings</h1>
      {/* can pass in props as a param, these first letters of componenets need to be capital */}
      <Hello name={name} />
      <Footer />
    </>
  );
};

// need to keep export here
export default App;
