const buttons = document.querySelectorAll('.Button')

const body = document.querySelector("body")

buttons.forEach(function (button)
 {
    console.log(button);
    button.addEventListener('click', function (A) {
        console.log(A);
        console.log(A.target);

        if (A.target.id === 'Violet') {
            body.style.backgroundColor = A.target.id;
        }

        if (A.target.id === 'Indigo') {
            body.style.backgroundColor = A.target.id;
        }

        if (A.target.id === 'Blue') {
            body.style.backgroundColor = A.target.id;
        }
        if (A.target.id === 'Green') {
            body.style.backgroundColor = A.target.id;
        }
        if (A.target.id === 'Yellow') {
            body.style.backgroundColor = A.target.id;
        }
        if (A.target.id === 'Orange') {
            body.style.backgroundColor = A.target.id;
        }
        if (A.target.id === 'Red') {
            body.style.backgroundColor = A.target.id;
        }

    })
});
