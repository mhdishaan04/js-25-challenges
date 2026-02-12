function arrayPlusArray(arr1, arr2) {
  let res=0;
  for(let i=0;i<arr1.length;i++)
    {
      res=res+arr1[i];
    }
  for(let j=0;j<arr2.length;j++)
    {
      res=res+arr2[j];
    }
  return res; 
}