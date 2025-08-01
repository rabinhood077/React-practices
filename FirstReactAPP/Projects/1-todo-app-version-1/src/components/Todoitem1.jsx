function Todoitem() {
  let Itemname="comw's milk";
  let date="03/04/2020";
  return (
    <div class="row">
      <div class="col-6">{Itemname}</div>
      <div class="col-4">{date}</div>
      <div class="col-2">
        <button class="btn btn-danger">Delete</button>
      </div>
    </div>
  );
}
export default Todoitem;
