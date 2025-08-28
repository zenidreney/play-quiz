import { clsx } from "clsx";

function Game(props) {
    //console.log(props);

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
                        const className = clsx("option-btn", option.isChecked && "checked");
                        return (
                            <button
                                key={option.id}
                                id={option.id}
                                onClick={props.handleOptionBtn}
                                className={className}>
                                {option.text}
                            </button>
                        );
                    })}
                </div>
            </div>
        );
    });

    return <section className="game">{questionElements} </section>;
}

export default Game;
