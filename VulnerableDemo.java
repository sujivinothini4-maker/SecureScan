// INTENTIONALLY VULNERABLE TEST FILE
// Used only to test SecureScan's source-code scanner.
// Do not use in production.
import java.sql.*;

public class VulnerableDemo {

    public void login(String username, String password) throws Exception {

        String query = "SELECT * FROM users WHERE username = '" 
                       + username + "'";

        Statement stmt = connection.createStatement();
        ResultSet rs = stmt.executeQuery(query);

        String secret = "admin123";

        Runtime.getRuntime().exec("cmd /c " + username);

        MessageDigest.getInstance("MD5");
    }
}