const Header = (props) => {
  return (
    <div>
      <h1>
        {props.course}
      </h1>
    </div>
  )
}

const Content  = (props) => {
  return(
    <div>
      <p>
        Part: {props.part}, Num Exercises: {props.exercises}
      </p>
    </div>
  )
}

const Total = (props) => {
  return(
    <div>
      <p>
        Number of exercises: {props.part1 + props.part2 + props.part3}
      </p>
    </div>
  )
}

const App = () => {
  const course = 'Desenvolvimento de aplicação Half Stack'
  /* const part1 = 'Fundamentos da biblioteca React'
  const exercises1 = 10
  const part2 = 'Usando props para passar dados'
  const exercises2 = 7
  const part3 = 'Estado de um componente'
  const exercises3 = 14 */
  const parts_and_exercises = [
    {part: 'Fundamentos da biblioteca React', exercises: 10},
    {part: 'Usando props para passar dados', exercises: 7},
    {part: 'Estado de um componente', exercises: 14}
  ]

  return (
    <div>
      <Header course={course} />
      <Content part={parts_and_exercises[0].part} exercises={parts_and_exercises[0].exercises} />
      <Content part={parts_and_exercises[1].part} exercises={parts_and_exercises[1].exercises} />
      <Content part={parts_and_exercises[2].part} exercises={parts_and_exercises[2].exercises} />
      <Total part1={parts_and_exercises[0].exercises} part2={parts_and_exercises[1].exercises} part3={parts_and_exercises[2].exercises} />
    </div>
  )
}

export default App