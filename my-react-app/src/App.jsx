//creating a component in react

// Example 1 -> using multiple elements

// const App = () => {
//   const invalidJSX = (
//   <div>
//     <h1>first element</h1> <h2>second element</h2>
//   </div>
//   );
//   return (
//     <div>
//       <h2>coding is fun</h2>
//       {invalidJSX}
//     </div>
//   )
// };

// Example 2-> adding input coloumn and a button and alert message
// const App = () => {
//   const buttonStyle = {
//     backgroundColor: "blue",
//     color: "white",
//     padding: "10px 20px",
//     border: "none",
//     borderRadius: "5px",
//   }

//   return (
//     <div>
//       <h2>coding is fun</h2>
//       <p className="alert-title">Alert message</p>
//       <label htmlFor="name">First Name</label>
//       <input type="text"/>
//       <button style={buttonStyle}>Submit</button>
//     </div>
//   )
// };

// export default App;

// example 3 -> using state variable , for rendering conditionally

// const App = () => {
//   const isLoggedIn = false;
//   return <div>
//     {
//       isLoggedIn ? (
//         <div>
//           <h2>Welcome User</h2>
//         </div>
//       ) : (
//         <div>
//           <h2>Please Login</h2>
//         </div>
//       )
//     }
//   </div>
// };

// export default App;

// Example 4 - > showing notifiations if the number is greater
// const App = () => {
//   const notifications = 5;
//   return (
//     <div>
//       {notifications > 0 && <div>You have {notifications} notifications</div>}
//     </div>
//   )
// };

// export default App;

const App = () => {
  const fruits = ["apple", "banana", "orange"];
  return (
    <>
      <ol>
        {fruits.map((fruit, index) => (
          <li key={index}>
            {fruit} {index}
          </li>
        ))}
      </ol>
    </>
  );
};

export default App;
