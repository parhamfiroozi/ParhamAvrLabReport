$regfile = "8535def.dat"
$crystal = 3686500

Config Lcdpin = Pin , Db4 = Portc.2 , Db5 = Portc.3 , Db6 = Portc.4 , Db7 = Portc.5 , E = Portc.1 , Rs = Portc.0
Config Lcd = 16 * 2
Cursor Off
Cls
Locate 1 , 1
Lcd "Student Name"
Locate 2 , 1
Lcd "00000000"
Wait 2

Display Off
Waitms 50
Cls
Locate 1 , 1
Lcd "GOOD BYE"
Display On
End
