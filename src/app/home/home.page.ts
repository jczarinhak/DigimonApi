// src/app/home/home.page.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar,
  IonSearchbar,
  IonList,
  IonItem,
  IonThumbnail,
  IonLabel,
  IonSpinner,
  IonAlert,
  IonIcon
} from '@ionic/angular/standalone';
import { DigimonService, Digimon } from '../services/digimon.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    IonIcon, 
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonSearchbar,
    IonList,
    IonItem,
    IonThumbnail,
    IonLabel,
    IonSpinner,
    IonAlert
  ]
})
export class HomePage {
  digimons: Digimon[] = [];
  searchTerm: string = '';
  isLoading: boolean = false;
  showAlert: boolean = false;
  alertMessage: string = '';

  constructor(private digimonService: DigimonService) {}

  buscarDigimon() {
    if (!this.searchTerm.trim()) {
      this.digimons = [];
      return;
    }

    this.isLoading = true;
    this.digimons = [];

    const id = Number(this.searchTerm);
    
    if (!isNaN(id) && id > 0) {
      this.buscarPorId(id);
    } else {
      this.buscarPorNome();
    }
  }

  private buscarPorNome() {
    this.digimonService.getByName(this.searchTerm).subscribe({
      next: (data: Digimon[]) => {
        this.digimons = data;
        this.isLoading = false;
        
        if (data.length === 0) {
          this.mostrarAlerta('Nenhum Digimon encontrado com esse nome');
        }
      },
      error: (err: any) => {
        console.error('Erro ao buscar Digimon:', err);
        this.isLoading = false;
        this.mostrarAlerta('Erro ao buscar Digimon');
      }
    });
  }

  private buscarPorId(id: number) {
    this.digimonService.getById(id).subscribe({
      next: (data: Digimon | null) => {
        this.isLoading = false;
        
        if (data) {
          this.digimons = [data];
        } else {
          this.mostrarAlerta(`Nenhum Digimon encontrado com ID ${id}`);
        }
      },
      error: (err: any) => {
        console.error('Erro ao buscar Digimon por ID:', err);
        this.isLoading = false;
        this.mostrarAlerta('Erro ao buscar Digimon por ID');
      }
    });
  }

  private mostrarAlerta(mensagem: string) {
    this.alertMessage = mensagem;
    this.showAlert = true;
    
    setTimeout(() => {
      this.showAlert = false;
    }, 3000);
  }

  limparBusca() {
    this.searchTerm = '';
    this.digimons = [];
    this.isLoading = false;
  }

  // Métodos auxiliares para exibir as informações
  getFirstImage(digimon: Digimon): string {
    return digimon.images && digimon.images.length > 0 
      ? digimon.images[0].href 
      : 'https://via.placeholder.com/100x100?text=Sem+Imagem';
  }

  getLevels(digimon: Digimon): string {
    if (!digimon.levels || digimon.levels.length === 0) return 'Nenhum nível';
    return digimon.levels.map(level => level.level).join(', ');
  }

  getAttributes(digimon: Digimon): string {
    if (!digimon.attributes || digimon.attributes.length === 0) return 'Nenhum atributo';
    return digimon.attributes.map(attr => attr.attribute).join(', ');
  }

  getTypes(digimon: Digimon): string {
    if (!digimon.types || digimon.types.length === 0) return 'Nenhum tipo';
    return digimon.types.map(type => type.type).join(', ');
  }

  getFields(digimon: Digimon): string {
    if (!digimon.fields || digimon.fields.length === 0) return 'Nenhum campo';
    return digimon.fields.map(field => field.field).join(', ');
  }
}