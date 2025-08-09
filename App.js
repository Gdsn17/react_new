



const parent = React.createElement("div", {id:"parent"},[
    React.createElement("div", {id:"child"},[
    React.createElement("h1", {}, "iam child  "),
    React.createElement("h2", {}, "iam child 1"),
]),
    React.createElement("div", {id:"child1"},[
    React.createElement("h1", {}, "iam child 2  "),
    React.createElement("h2", {}, "iam child 3"),
]),
]);



console.log(parent)

        const root = ReactDOM.createRoot(document.getElementById("root"));

        root.render(parent);