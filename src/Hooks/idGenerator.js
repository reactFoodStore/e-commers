let generatedID = []

export const generatorID = () => {
  
    const currId = generatedID.length + 1;
    generatedID.push(currId)
    
    return currId
}