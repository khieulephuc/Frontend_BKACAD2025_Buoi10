function Form() {
  return (
    <form action="">
      <legend>Member Information</legend>
      <table cellPadding='5'>
        <tr>
          <td>Name</td>
          <td>
            <input type="text" name="txtname" size="40"/>
          </td>
        </tr>
        <tr>
          <td>Company</td>
          <td>
            <input type="text" name="txtcompany" size="40"/>
          </td>
        </tr>
        <tr>
          <td>Address</td>
          <td>
            <textarea name="txtaadress" cols="50" rows="4"></textarea>
          </td>
        </tr>
        <tr>
          <td>Country</td>
          <td>
            <select name="sltype">
                <option value="Vietnam">Vietnam</option>
            </select>
          </td>
        </tr>
        <tr>
          <td>Membership Type</td>
          <td>
            <input type="radio" name="rdomember" value="individual"/>Individual
            <input type="radio" name="rdomember" value="business"/>Business
            <input type="radio" name="rdomember" value="organization"/>Organization
          </td>
        </tr>
        <tr>
          <td>Post Info by</td>
          <td>
            <input type="checkbox" name="chkpost" value="email"/>Email
            <input type="checkbox" name="chkpost" value="post"/>Post
          </td>
        </tr>
        <tr>
          <td>Enter Password</td>
          <td>
            <input type="text" name="txtpassword" size="40"/>
          </td>
        </tr>
        <tr>
          <td>Retype Password</td>
          <td>
            <input type="text" name="txtretype" size="40"/>
          </td>
        </tr>
        <tr>
          <td>Email Address</td>
          <td>
            <input type="text" size="40"/>
          </td>
        </tr>
        <tr>
          <td>Want Newsletter</td>
          <td>
            <input type="radio" name="rdonews" value="yes"/>Yes
            <input type="radio" name="rdonres" value="no"/>No
          </td>
        </tr>
        <tr>
          <td colSpan="2" align="center">
            <input id="button" type="submit" value="Submit"/>
            <input id="button" type="reset" value="Reset"/>
          </td>
        </tr>
      </table>
    </form>
  );
}

export default Form;
