const formatValue = (input: number | string | boolean) => {
  if (typeof input === 'string') {
    return input.toUpperCase()
  }
  else if (typeof input === 'number') {
    return input * 10
  }
  else {
    if (input === true) {
      return false
    }
    return true
  }
}





const getLength =(value:string|any[]):number=>{
  if(typeof value==='string'){
    return value.length
  }
  else if (Array.isArray(value)) {
    return value.length;
  }
  return 0;
}

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails ():string{
   return `'Name: ${this.name}, Age: ${this.age}'`
  }
}




type Item={
  title:string;
  rating:number;
}
const filterByRating =(items:Item[]):Item[]=>{

  let newArray:Item[]=[];

  for(let i=0;i<items.length;i++){
    if(items[i].rating>=4 ){
      newArray.push(items[i])
    }
  }
return newArray;
}





type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean
}

const filterActiveUsers = (user: User[]): User[] => {

  let newArray: User[] = [];

  for (let i = 0; i < user.length; i++) {
    if (user[i].isActive === true) {
      newArray.push(user[i]);
    }
  }
  return newArray;
}


interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

const printBookDetails = (books: Book) => {
  const available = books.isAvailable ? "Yes" : "No";
  console.log(`Title: ${books.title}, Author: ${books.author}, Published: ${books.publishedYear}, Available: ${available}`);
}



const getUniqueValues =(arr1:number[]|string[],arr2:number[]|string[]):number[]|string[]=>{

let newArr=arr1;
for(let i=0;i<arr2.length;i++){
  const current=arr2[i];
  let isUnique=true;
  for(let j=0;j<newArr.length;j++){
    if(newArr[j]===current){
      isUnique=false;
      break;
    }
  }
  if(isUnique===true){
    newArr[newArr.length]=current
  }
}
return newArr

}


type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number
}

const calculateTotalPrice = (products: Product[]): number => {
  let totalPrice = 0;

  products.map(item => {
    const originalPrice = item.price * item.quantity;
    totalPrice += item.discount ? originalPrice * (100 - item.discount) / 100 : originalPrice
  })

  return totalPrice;
}
