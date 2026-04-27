export const createElement = (div: string) => {
    return document.createElement(div);
}

export const createTextElement = (div: string, text: string) => {
    const element = document.createElement(div);
    element.appendChild(document.createTextNode(text));
    return element;
}