function getAverage(marks)
{
  //TODO : calculate the downward rounded average of the marks array
  let avg=0;
  let sum=0;
  for(let i=0;i<marks.length;i++)
    {
      sum=sum+marks[i];
      avg=sum/(marks.length);
    }
  return Math.floor(avg);
}