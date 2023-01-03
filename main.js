 

function verify() {

  console.log("-----NEW REQUEST-----")
  console.log("sending request to server");

  //getting elements
  var question = 'a+(b+c)'; //-------------Needs to be dynamic
  var rhs = '(a+b)+c';
  var input = document.getElementById("in").value.trim();
  var output = document.getElementById('outHolder');
  MathJax.texReset(); //reset labels

  //contacting server a.k.a Ajax here
  xmlhttp = new XMLHttpRequest();
  xmlhttp.open("POST","http://localhost:8001/", true); //server address
  xmlhttp.setRequestHeader("Content-Type","application/json");
  xmlhttp.onreadystatechange = function(){

        //reponse listener
        if (xmlhttp.readyState==4 && xmlhttp.status==200){
          serveTemp=JSON.parse(xmlhttp.responseText);
          serveStr = serveTemp["res"];
          console.log('Json received from server:' + serveStr + " : " + serveTemp);

          if(serveStr.includes('ERROR')){

            //displaying the error
            alert(serveStr);
            //need to repond to errors correctly

          } else if(serveStr.includes('WRONG')){
                 
            //displaying the step is not equating
            alert(serveStr);
            
          } else if (serveTemp["p9"]==0) {

            console.log(serveStr);


            document.getElementById("in").value = "";

          
            //converting TeX 
            MathJax.tex2chtmlPromise(serveStr).then(function (node) {

              output.insertBefore(node, document.getElementById('out'));

              if(input==rhs || serveTemp['parsed'] ==rhs ){
                document.getElementById('out').innerHTML = '[]';

                document.getElementById("in").style.display = 'none';
                document.getElementById("btn").style.display = 'none';
                
              }

              MathJax.startup.document.clear();
              MathJax.startup.document.updateDocument();

            }).catch(function (err) {

              //Error output if error
              output.appendChild(document.createElement('pre')).appendChild(document.createTextNode(err.message));

            })

          } else{

            alert("Wrong Prove statement!");
            
          }
        } 
  }

  var msg = {
    "in" : input,
    "Q" : question
  }
  //sending the ajax request
  xmlhttp.send(JSON.stringify(msg));
 
  
  console.log('String sent to server:' + input);
}
