const coding = ["js", "ruby", "java", "python", "cpp"]

//callback function : give me a function in parameters that what i need to do.
//                    and it does not has name
//                    foreach does not return value
coding.forEach( function (val){
    // console.log(val);
} )

// js
// ruby
// java
// python
// cpp

//-----------------------------
coding.forEach( (item) => {
    // console.log(item);
} )

// js
// ruby
// java
// python
// cpp

//-----------------------------
function printMe(item){
    // console.log(item);
}

// coding.forEach(printMe)    //DOOOONTKNOWWW //Need to give reference don't execute it.

// js
// ruby
// java
// python
// cpp

//-----------------------------

coding.forEach( (item, index, arr)=> {
//     console.log(item, index, arr);
} )

// js 0 [ 'js', 'ruby', 'java', 'python', 'cpp' ]
// ruby 1 [ 'js', 'ruby', 'java', 'python', 'cpp' ]
// java 2 [ 'js', 'ruby', 'java', 'python', 'cpp' ]
// python 3 [ 'js', 'ruby', 'java', 'python', 'cpp' ]
// cpp 4 [ 'js', 'ruby', 'java', 'python', 'cpp' ]

//-----------------------------

const myCoding = [
    {
        languageName: "javascript",
        languageFileName: "js"
    },
    {
        languageName: "java",
        languageFileName: "java"
    },
    {
        languageName: "python",
        languageFileName: "py"
    },
]
myCoding.forEach( (item,index,arrofobj) => {
    // console.log(item,index,arrofobj);

    // { languageName: 'javascript', languageFileName: 'js' } 0 [
    //     { languageName: 'javascript', languageFileName: 'js' },
    //     { languageName: 'java', languageFileName: 'java' },
    //     { languageName: 'python', languageFileName: 'py' }
    //   ]
    //   { languageName: 'java', languageFileName: 'java' } 1 [
    //     { languageName: 'javascript', languageFileName: 'js' },
    //     { languageName: 'java', languageFileName: 'java' },
    //     { languageName: 'python', languageFileName: 'py' }
    //   ]
    //   { languageName: 'python', languageFileName: 'py' } 2 [
    //     { languageName: 'javascript', languageFileName: 'js' },
    //     { languageName: 'java', languageFileName: 'java' },
    //     { languageName: 'python', languageFileName: 'py' }
    //   ]
} )

myCoding.forEach( (item) => {
    // console.log(item);
            // { languageName: 'javascript', languageFileName: 'js' }
            // { languageName: 'java', languageFileName: 'java' }
            // { languageName: 'python', languageFileName: 'py' }
})

myCoding.forEach( (item) => {
    console.log(item.languageName);
//      javascript
//      java
//      python
});