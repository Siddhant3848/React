function customRender(reactElement, container){
    /*  method 1 creating each attribute
    const domElement =document.createElement
    (reactElement.type)
    domElement.innerHTML =reactElement.children
    domElement.setAttribute('href', reactElement.props.href)

    domElement.setAttribute('target', reactElement.props.target)

    container.appendChild(domElement)
}
    */

//method 2: using a loop
const domElement = document.createElement(reactElement.type)
domElement.innerHTML= reactElement.children

for (const prop in reactElement.props) {
    if(prop == 'children') continue;
    domElement.setAttribute(prop,reactElement.props[prop])
    }
    container.appendChild(domElement)
}
const reactElement = {
        type: 'a',
        props: {
            href: 'https://google.com',
            target: '_blank'
        },
        children: 'click me to visit google'
}

const mainContainer = document.querySelector('#root')


//inorder to create a custom react element we created a container that uses root element and a render methond i.ecustomRender  method uses two things:1) what to inject(react element)   2)where to inject(maincontainer)
//now inside react element  theres a 1)type and 2)properties(ie props) and what to write (ie click to go to google)
customRender(reactElement, mainContainer)