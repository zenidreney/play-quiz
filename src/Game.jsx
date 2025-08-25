function Game(props) {
    //console.log(props);

    const questionsArray = props.questionsData;

    const questionElements = questionsArray.map((question) => {
        
        //console.log(question)
        const options = [...question.incorrect, question.correct]
        

        return (
            <div key={question.id} className="question-container">
                <p>{question.question}</p>
                <p>{options} </p>
            </div>
        );
    });

    return <section className="game">{questionElements} </section>;
}

export default Game;
