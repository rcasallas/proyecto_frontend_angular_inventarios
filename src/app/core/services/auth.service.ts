import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';

@Service()
export class AuthService {

  url_base = environment.servidor_lavavel;
  http = inject(HttpClient);


  funLoginLaravel(credenciales: any){
    return this.http.post(`${this.url_base}/api/v1/auth/login`,credenciales)
  }

  funRegister(){

  }
  funPerfil(){

    return this.http.get(
      `${this.url_base}/api/v1/auth/profile` /*, {
      headers: { Authorization: "Bearer "+localStorage.getItem("access_token")},
    }*/,
    );
  }
  funLogout(){

  }
}
