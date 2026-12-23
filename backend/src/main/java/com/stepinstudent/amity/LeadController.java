package com.stepinstudent.amity;
import jakarta.validation.Valid;import jakarta.validation.constraints.*;import org.springframework.beans.factory.annotation.Value;import org.springframework.http.*;import org.springframework.mail.SimpleMailMessage;import org.springframework.mail.javamail.JavaMailSender;import org.springframework.web.bind.annotation.*;import java.util.*;
@RestController @RequestMapping("/api") @CrossOrigin(origins={"http://localhost:5173","http://127.0.0.1:5173"})
public class LeadController {
 private final LeadRepository repo; private final JavaMailSender mail;
 @Value("${app.lead-notification-email:}") private String notifyTo;
 @Value("${app.admin-key}") private String adminKey;
 public LeadController(LeadRepository r,JavaMailSender m){repo=r;mail=m;}
 public record LeadRequest(@NotBlank String name,@Pattern(regexp="[6-9][0-9]{9}") String phone,@Email @NotBlank String email,String whatsapp,String level,@NotBlank String program,@NotBlank String state,@NotBlank String city,String session,boolean contactConsent,boolean shareConsent,String source,String pageUrl){}
 @PostMapping("/leads") public ResponseEntity<?> create(@Valid @RequestBody LeadRequest q){
  if(!q.contactConsent()) return ResponseEntity.badRequest().body(Map.of("error","Contact consent is required."));
  Lead l=new Lead();l.setName(q.name());l.setPhone(q.phone());l.setEmail(q.email());l.setWhatsapp(q.whatsapp());l.setLevel(q.level());l.setProgram(q.program());l.setState(q.state());l.setCity(q.city());l.setSessionName(q.session());l.setContactConsent(q.contactConsent());l.setShareConsent(q.shareConsent());l.setSource(q.source());l.setPageUrl(q.pageUrl());
  Lead saved=repo.save(l);
  if(notifyTo!=null&&!notifyTo.isBlank()){try{SimpleMailMessage msg=new SimpleMailMessage();msg.setTo(notifyTo);msg.setSubject("New Amity Lucknow enquiry #"+saved.getId());msg.setText("New enquiry received\\nName: "+saved.getName()+"\\nPhone: "+saved.getPhone()+"\\nEmail: "+saved.getEmail()+"\\nProgramme: "+saved.getProgram()+"\\nLevel: "+saved.getLevel()+"\\nCity: "+saved.getCity()+", "+saved.getState()+"\\nShare consent: "+saved.isShareConsent());mail.send(msg);}catch(Exception ignored){}}
  return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("leadId",saved.getId(),"message","Enquiry received"));
 }
 @GetMapping("/admin/leads") public ResponseEntity<?> all(@RequestHeader(value="X-Admin-Key",required=false) String key){if(!Objects.equals(adminKey,key))return ResponseEntity.status(401).body(Map.of("error","Unauthorized"));return ResponseEntity.ok(repo.findAll());}
}