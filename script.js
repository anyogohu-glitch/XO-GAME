
let turn = "O"

const ElementX = "X"
const ElementO = "O"

let Element = String
let Win = false

function change_turn(id) {
    if (Win === false) {
        const Box = document.getElementById(id)

        if (Box.textContent.trim() !== "") return;

        if (turn === "X") {
            Box.textContent = "X"
            turn = "O";
            
        } else {
            Box.textContent = "O"
            turn = "X";
        }

    who_win(id)
 
    }
    
   
}

function restart() {
    location.reload()
}

function who_win(id) {

    const Box1 = document.getElementById("box1")
    const Box2 = document.getElementById("box2")
    const Box3 = document.getElementById("box3")
    const Box4 = document.getElementById("box4")
    const Box5 = document.getElementById("box5")
    const Box6 = document.getElementById("box6")
    const Box7 = document.getElementById("box7")
    const Box8 = document.getElementById("box8")
    const Box9 = document.getElementById("box9")
    
    if (Box1.textContent === Box2.textContent && Box2.textContent === Box3.textContent && Box1.textContent != "") {
        Win = true
        
        Box1.style.background = '#3bff0aff'
        Box2.style.background = '#3bff0aff'
        Box3.style.background = '#3bff0aff'
        

        if (Box1.textContent == "X") {
            document.getElementById("titlee").textContent = "X Winner"
        } else {
            document.getElementById("titlee").textContent = "O Winner"
        }
    }

    if (Box1.textContent === Box4.textContent && Box4.textContent === Box7.textContent && Box1.textContent != "") {
        Win = true
        
        Box1.style.background = '#3bff0aff'
        Box4.style.background = '#3bff0aff'
        Box7.style.background = '#3bff0aff'


        if (Box1.textContent == "X") {
            document.getElementById("titlee").textContent = "X Winner"
        } else {
            document.getElementById("titlee").textContent = "O Winner"
        }
    }

    if (Box1.textContent === Box5.textContent && Box5.textContent === Box9.textContent && Box1.textContent != "") {
        Win = true
        
        Box1.style.background = '#3bff0aff'
        Box5.style.background = '#3bff0aff'
        Box9.style.background = '#3bff0aff'


        if (Box1.textContent == "X") {
            document.getElementById("titlee").textContent = "X Winner"
        } else {
            document.getElementById("titlee").textContent = "O Winner"
        }
    }


    if (Box3.textContent === Box5.textContent && Box7.textContent === Box3.textContent && Box3.textContent != "") {
        Win = true
        
        Box3.style.background = '#3bff0aff'
        Box5.style.background = '#3bff0aff'
        Box7.style.background = '#3bff0aff'


        if (Box3.textContent == "X") {
            document.getElementById("titlee").textContent = "X Winner"
        } else {
            document.getElementById("titlee").textContent = "O Winner"
        }
    }

    if (Box2.textContent === Box5.textContent && Box5.textContent === Box8.textContent && Box8.textContent != "") {
        Win = true
        
        Box2.style.background = '#3bff0aff'
        Box5.style.background = '#3bff0aff'
        Box8.style.background = '#3bff0aff'


        if (Box8.textContent == "X") {
            document.getElementById("titlee").textContent = "X Winner"
        } else {
            document.getElementById("titlee").textContent = "O Winner"
        }
    }

    if (Box3.textContent === Box6.textContent && Box6.textContent === Box9.textContent && Box9.textContent != "") {
        Win = true
        
        Box3.style.background = '#3bff0aff'
        Box6.style.background = '#3bff0aff'
        Box9.style.background = '#3bff0aff'


        if (Box3.textContent == "X") {
            document.getElementById("titlee").textContent = "X Winner"
        } else {
            document.getElementById("titlee").textContent = "O Winner"
        }
    }

    if (Box4.textContent === Box5.textContent && Box5.textContent === Box6.textContent && Box6.textContent != "") {
        Win = true
        
        Box4.style.background = '#3bff0aff'
        Box5.style.background = '#3bff0aff'
        Box6.style.background = '#3bff0aff'


        if (Box6.textContent == "X") {
            document.getElementById("titlee").textContent = "X Winner"
        } else {
            document.getElementById("titlee").textContent = "O Winner"
        }
    }

    if (Box7.textContent === Box8.textContent && Box8.textContent === Box9.textContent && Box7.textContent != "") {
        Win = true
        
        Box7.style.background = '#3bff0aff'
        Box8.style.background = '#3bff0aff'
        Box9.style.background = '#3bff0aff'


        if (Box7.textContent == "X") {
            document.getElementById("titlee").textContent = "X Winner"
        } else {
            document.getElementById("titlee").textContent = "O Winner"
        }
    }

}

