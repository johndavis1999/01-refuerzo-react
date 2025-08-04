interface Person {
  firstName: string;
  lastName: string;
  age: number;
  adress: Address
}

interface Address {
  country: string;
  houseNo: number
}

export const ObjectLiterals = () => {
  const person: Person = {
    firstName: ' John',
    lastName: ' Davis',
    age: 37,
    adress: {
      country: 'Ecuador',
      houseNo: 3204,
    }
  }

  return (
    <>
      <div>ObjectLiterals</div>
      <pre>
      { JSON.stringify(person, null, 2) }
      </pre>
    </>
  )
}