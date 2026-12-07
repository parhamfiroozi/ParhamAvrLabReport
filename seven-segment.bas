$regfile = "8535def.dat"
$crystal = 3686500
Config Portc = Output
Config Portb = Output
Dim H As Byte , E As Byte , L As Byte , P As Byte
Dim A As Byte
Main:
H = &B10001001
E = &B10000110
L = &B11000111
P = &B10001100
portb=255
do
For A = 1 To 20
Reset Portb.7
Portc = H
Waitms 10
Set Portb.7
Reset Portb.6
Portc = E
Waitms 10
Set Portb.6
Reset Portb.5
Portc = L
Waitms 10
Set Portb.5
Reset Portb.4
Portc = P
Waitms 10
Set Portb.4
Next A
Set Portb.7
Set Portb.6
Set Portb.5
Set Portb.4
Wait 1
loop
end
