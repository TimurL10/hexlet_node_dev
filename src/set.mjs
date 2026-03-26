const set = (obj, key,value) => {
    if (key in obj)
    return;

    if (obj && key && value) {
        obj[key] = value;
    }  
  return obj;
}

export { set };