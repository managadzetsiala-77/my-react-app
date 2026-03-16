import Button from "./Button";
export default function Header() {
    let pageName = "Main Page"
    return (
      <header>
        <h2>LOGO</h2>
        <nav>
          <ul>
            <li>
              <a href="">{pageName}</a>
            </li>
            <li>
              <a href="">About</a>
            </li>
            <li>
              <a href="">Contact</a>
            </li>
          </ul>
        </nav>
        <Button param="loginBtn">
          <span>login</span>
        </Button>
      </header>
    );
  }