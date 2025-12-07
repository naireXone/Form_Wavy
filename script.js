const labels = document.querySelectorAll('.form-control label'); /** Selects all label elements inside any element with the class 'form-control' **/

labels.forEach(label => { /** Loops through each label so we can apply the animation logic individually **/
    label.innerHTML = label.innerText
        .split('') /** Breaks the label text into an array of individual characters **/
        .map((letter, index) => 
            `<span style="transition-delay: ${index * 50}ms">${letter}</span>`
            /** Wraps each character in a span and staggers the animation delay based on its position **/
        )
        .join('') /** Puts all the wrapped characters back together into one HTML string **/
})
