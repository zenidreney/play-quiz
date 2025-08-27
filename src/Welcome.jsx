function Welcome(props) {
    return <section className="welcome">
        <h1>Quizzical</h1>
        <h2>Some description if needed</h2>
        <button className="welcome-btn" onClick={props.gameOn}>Start Quiz</button>
    </section>
}

export default Welcome