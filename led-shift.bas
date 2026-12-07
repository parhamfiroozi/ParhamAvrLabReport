$regfile = "8535def.dat"
$crystal = 3686500
Config PortB = Output
Config Pina.0 = Input
Config Pina.1 = Input
Dim A As Byte
A = 255
PortB =&b11111111
Declare Sub A1
Declare Sub A2
Main:
If Pina.0 = 0 Then Call A1
If Pina.1 = 0 Then Call A2
Goto Main
end
A1:
shift A,right,1
PortB = A
Waitms 135
Return
A2:
shift A,left,1
a=a or &b00000001
PortB = A
Waitms 135
Return
End
