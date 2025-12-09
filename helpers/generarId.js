const generarId = () => {
  let date = Date.now().toString(32);
  let random = Math.random().toString(32).substring(2);
  return date + random;
};

export default generarId;
