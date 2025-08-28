function Welcome(props) {
    return <section className="welcome">
        <h1>Play Quiz</h1>
        <h2>Up for a general knowlege challange!?</h2>
        <button className="btn welcome-btn" onClick={props.gameOn}>Start Quiz</button>
    </section>
}

export default Welcome