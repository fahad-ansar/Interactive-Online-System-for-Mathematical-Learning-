function convert() {

  console.log("-----NEW REQUEST-----")
  console.log("sending request to server");

  //getting elements
  var input = document.getElementById("in").value.trim();
  var output = document.getElementById('out');
  output.innerHTML = '';//Cleaning
  MathJax.texReset(); //reset labels

  //contacting server a.k.a Ajax here
  xmlhttp = new XMLHttpRequest();
  xmlhttp.open("POST","http://localhost:8001/", true); //server address
  xmlhttp.setRequestHeader("Content-Type","application/json");
  xmlhttp.onreadystatechange=function(){

        //reponse listener
        if (xmlhttp.readyState==4 && xmlhttp.status==200){
          serveStr=xmlhttp.responseText;
          console.log('Json received from server:' + serveStr);

          if(serveStr.includes('ERROR')){
            alert(serveStr);
            //need to repond to errors correctly
          }

          var parser = JSON.parse(serveStr)[0][0];
          var cStr = parser['a'] + parser['op'] + parser['b'];
          console.log('JSON parsed to:' + cStr );
          //converting TeX 
          MathJax.tex2chtmlPromise(cStr).then(function (node) {


            console.log('Showing string through mathjax');
            //Equation output if no error
            output.appendChild(node);
            MathJax.startup.document.clear();
            MathJax.startup.document.updateDocument();

          }).catch(function (err) {

            //Error output if error
            output.appendChild(document.createElement('pre')).appendChild(document.createTextNode(err.message));

          })

        }
  }
  console.log('String sent to server:' + input);
  //sending the ajax request
  xmlhttp.send(input);



  
}
