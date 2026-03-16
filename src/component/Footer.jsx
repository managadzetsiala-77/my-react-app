import Button from "./Button"
export default function Footer() {
    return ( <footer>
      <h2>This is footer content</h2>
      <Button param="loginBtn footerBtn">
        <span>
          this is footer button
        </span>
      </Button>
    </footer>)
  }