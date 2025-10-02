import React, {Component} from "react";

class App extends Component{
    render(){
        return(
            <div class="container mt-3">
            <h2>Hoverable Dark Table</h2>
                <table class="table table-dark table-hover">
                   <thead>
                     <tr>
                        <th>Firstname</th>
                        <th>Lastname</th>
                        <th>Address</th>
                    </tr>
                 </thead>
                <tbody>
                    <tr>
                        <td>John</td>
                        <td>Doe</td>
                        <td>john@example.com</td>
                  </tr>
                    <tr>
                        <td>Mary</td>
                        <td>Moe</td>
                        <td>mary@example.com</td>
                  </tr>
                    <tr>
                        <td>July</td>
                        <td>Dooley</td>
                        <td>july@example.com</td>
                  </tr>
            </tbody>
         </table>
         <p>Use the contextual classes to provide "meaning through colors":</p>
         <p class="text-muted">This text is muted.</p>
         <p class="text-primary">This text is important.</p>
         <p class="text-success">This text indicates success.</p>
         <p class="text-info">This text represents some information.</p>
         <p class="text-warning">This text represents a warning.</p>
         <p class="text-danger">This text represents danger.</p>
         <p class="text-secondary">Secondary text.</p>
         <p class="text-dark">This text is dark grey.</p>
         <p class="text-body">Default body color (often black).</p>
         <p class="text-light">This text is light grey (on white background).</p>
         <p class="text-white">This text is white (on white background).</p>
        </div>
        );
    }
}
export default App;