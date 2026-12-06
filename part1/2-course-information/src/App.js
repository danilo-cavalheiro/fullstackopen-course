const Header = (props) => {
  return (
    <div>
      <h1>
        {props.course}
      </h1>
    </div>
  )
}

const Content = (props) => {
  const data = props.data
  return (
    <div>
      <Part part={data[0].part} exercises={data[0].exercises} />
      <Part part={data[1].part} exercises={data[1].exercises} />
      <Part part={data[2].part} exercises={data[2].exercises} />
    </div>
  )
}

const Part = (props) => {
  return (
    <div>
      <p>
        {props.part} {props.exercises}
      </p>
    </div>
  )
}

const Total = (props) => {
  const data = props.data
  return (
    <div>
      <p>
        Number of exercises: {data[0].exercises + data[1].exercises + data[2].exercises}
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
      <Content data={parts_and_exercises}/>
      <Total data={parts_and_exercises} />
    </div>
  )
}

export default App