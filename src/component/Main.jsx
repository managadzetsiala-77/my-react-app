import Button from "./Button"
export default function Main() {
    let h3Style = {color: "red", fontSize: "25px", background: "blue"}
    return(  <main>
      <h2>This is main content</h2>
      <Button param="mainBtn">
        <span>
          this is main batton
        </span>
      </Button>
      <h3 style={h3Style}>This is H3</h3>
    </main>)
  }
  