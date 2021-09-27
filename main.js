function convert() {
  
  //getting elements
  var input = document.getElementById("in").value.trim();
  var output = document.getElementById('out');
  output.innerHTML = '';//Cleaning
  MathJax.texReset(); //reset labels

  //converting TeX 
  MathJax.tex2chtmlPromise(input).then(function (node) {
    
    //Equation input if no error
    output.appendChild(node);
    MathJax.startup.document.clear();
    MathJax.startup.document.updateDocument();

  }).catch(function (err) {

    //Error output if error
    output.appendChild(document.createElement('pre')).appendChild(document.createTextNode(err.message));

  })
}

