let myTimerDisp = document.getElementById("timer");
        let startButton = document.getElementById("start");
        let resetButton = document.getElementById("reset");
        let stopButton = document.getElementById("stop");
        let getTimeButton = document.getElementById("getTime");
        let clrTimeButton = document.getElementById("clearTime");
        let myResultDisp = document.querySelector(".resultDisplay");
        let myStarterFunc;
        let secondsCount = 0;
        function timerStart() {
            myStarterFunc = setInterval(() => {
            myTimerDisp.innerText = secondsCount++;
            },1000)
                }
                function timerReset () {
                   myTimerDisp.innerText = 0;
                   secondsCount = 0;
                    clearInterval(myStarterFunc);
                }
                 function timerStop () {
                    clearInterval(myStarterFunc);
                }
                function timerGet() {
                    let myPara = document.createElement("p");
                    myPara.classList.add("res");
                    myPara.textContent = `The stop time is ${secondsCount - 1}`;
                    myResultDisp.append(myPara);
                }
                function clearAllPara () {
                    myResultDisp.innerHTML = "" ;
                }
        startButton.addEventListener('click',timerStart);
        resetButton.addEventListener('click',timerReset);
        stopButton.addEventListener('click', timerStop);
        getTimeButton.addEventListener('click', timerGet);
        clrTimeButton.addEventListener('click', clearAllPara);