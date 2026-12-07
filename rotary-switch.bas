$regfile = "8535def.dat"
$crystal = 3685400
Config Porta = Input
Config Portb = Output
Config Portc = Output
Dim A As Byte , B As Byte , C As Byte , D As Byte
Main:
Portb = 255
A = Pina
B = A And &B00001111
A = A And &B11110000
Shift A , Right , 4
C = Lookup(b , Data1)
D = Lookup(a , Data1)
Reset Portb.4
Portc = C
Waitms 2
Set Portb.4
Reset Portb.5
Portc = D
Waitms 2
Goto Main
End
Data1:
Data &B11000000 , &B11111001 , &B10100100 , &B10110000 , &B10011001 ,
&B10010010 , &B10000010 , &B11111000 , &B10000000 , &B10010000 , &B10001000 ,
&B10000011 , &B11000110 , &B10100001 , &B10000110 , &B10001110
