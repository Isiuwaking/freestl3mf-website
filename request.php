<?php
$to='requests@freestl3mf.com';
if($_SERVER['REQUEST_METHOD']!=='POST'){http_response_code(405);exit;}
$name=trim($_POST['name']??'');$email=filter_var($_POST['email']??'',FILTER_VALIDATE_EMAIL);
$idea=trim($_POST['idea']??'');$cat=trim($_POST['category']??'');$fmt=trim($_POST['format']??'');$price=trim($_POST['price']??'');
if(!$name||!$email||!$idea){echo 'Please fill name, a valid email, and explain what you want. <a href="index.html#request">Go back</a>';exit;}
$subject='Special STL request — '.$price;
$body="Name: $name\nEmail: $email\nCategory: $cat\nFile type: $fmt\nPrice shown: $price\n\nIdea:\n$idea\n";
$headers="From: requests@freestl3mf.com\r\nReply-To: $email\r\nContent-Type: text/plain; charset=UTF-8";
if(mail($to,$subject,$body,$headers)){echo '<h1>Thank you!</h1><p>Your special request was sent to requests@freestl3mf.com. We will reply to your email.</p><p><a href="index.html">Back to I&amp;J STL3MF Studio</a></p>';}
else{echo '<p>Sorry, the form could not send. Please email <a href="mailto:requests@freestl3mf.com">requests@freestl3mf.com</a> with your idea.</p>';}
?>