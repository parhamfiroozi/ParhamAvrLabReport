$regfile = "8535def.dat"
$crystal = 3686500
X4 Alias Pina.0
X5 Alias Pina.1
Config Portb = Output
Config Pina.0 = Input
Config Pina.1 = Input
Dim B As Byte
Dim A As Byte
A = 0
Portb =255
Declare Sub A1
Declare Sub A2
Main:
If X4 = 0 Then Call A1
If X5 = 0 Then Call A2
Goto Main
end
A1:
If A < 8 Then
Incr A
B = 2 ^ A
B = B - 1
Toggle B
Portb = B
End If
Waitms 135
Return
A2:
If A > 0 Then
Decr A
B = 2 ^ A
B = B - 1
Toggle B
Portb = B
End If
Waitms 135
Return
End
