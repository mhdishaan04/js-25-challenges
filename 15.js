function stringToArray(string){
  let j=0;
  let text="";
  let arr=[];
	// code code code
  for(let i=0;i<string.length;i++)
    {
      if(string[i]!=" ")
      {
        text=text+string[i];
      }
      else
      {
        arr[j]=text;
        text="";
        j++;
      }
    }
  arr[j]=text;
  
  return arr;
}