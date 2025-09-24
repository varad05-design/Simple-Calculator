$(document).ready(function(){

    $(".operation-btn").click(function(){

        let firstNo=$("#first-number").val();
        let secondNo=$("#second-number").val();
        operation=$(this).val();

        console.log(firstNo);
        console.log(secondNo);
        console.log(operation);

        let result;
        firstNo=parseFloat(firstNo);
        secondNo=parseFloat(secondNo);

        switch(operation)
        {
            case "+":
                result=firstNo+secondNo;
                break;
            case "-":
                result=firstNo-secondNo;
                break;
            case "*":
                result=firstNo*secondNo;
                break;
            case "/":
                if(secondNo==0){
                    alert("Cannot divide by zero");
                }
                else
                {
                    result=firstNo/secondNo;
                    break;
                }
        }
        $("#result-display").text(result);
    })
})

