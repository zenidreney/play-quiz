import { clsx } from "clsx";

function Game(props) {
    console.log(props);

    const questionsArray = props.questionsData;

    const questionElements = questionsArray.map((qu) => {
        //console.log(question)

        return (
            <div key={qu.id} className="question-container">
                <p>{qu.question}</p>
                <div className="option-btn-container">
                    {" "}
                    {qu.options.map((option) => {
                        //console.log(option);
                        const className = clsx(
                            "option-btn",
                            !props.isGameChecked && option.isChecked && "checked",
                            props.isGameChecked && option.isCorrect && "correct",
                            props.isGameChecked && option.isChecked && !option.isCorrect && "incorrect",
                            props.isGameChecked && !option.isCorrect && "transparent"
                        );
                        
                        return (
                            <button
                                key={option.id}
                                id={option.id}
                                onClick={props.handleOptionBtn}
                                className={className}
                                aria-pressed={option.isChecked}
                                >
                                {option.text}
                            </button>
                        );
                    })}
                </div>
            </div>
        );
    });

    return (
        <section className="game">
            {questionElements}
            {!props.isGameChecked ? (
                <button className="btn check-btn" onClick={props.handleCheckAnswers}>
                    Check Answers
                </button>
            ) : (
                <div className="new-game-container">
                    <p>You have {props.correctCount} / 5 correct answers</p>
                    <button className="btn new-btn" onClick={props.newGame}>
                        New Game
                    </button>
                </div>
            )}
        </section>
    );
}

export default Game;
