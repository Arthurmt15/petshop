import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideDynamicIcon, LucideLayoutDashboard, LucideCalendarDays, LucidePawPrint, LucideUsersRound, LucidePackage, LucideScissors, LucideShoppingBag, LucideChartNoAxesCombined, LucideSettings, LucideSearch, LucideBell, LucidePlus, LucideChevronDown, LucideChevronLeft, LucideChevronRight, LucideMoreHorizontal, LucideArrowUpRight, LucideClock3, LucideCircleCheck, LucideCircleAlert, LucideDog, LucideCat, LucideX, LucideMenu, LucideSparkles, LucideCalendarPlus, LucideArrowRight, LucideFilter, LucideDownload } from '@lucide/angular';
import type { LucideIcon } from '@lucide/angular';

type Section = 'Visão geral' | 'Agenda' | 'Clientes & pets' | 'Serviços' | 'Estoque' | 'Vendas' | 'Relatórios';
interface Appointment { time: string; name: string; pet: string; service: string; color: string; status: string; }
interface Client { name: string; pet: string; breed: string; phone: string; lastVisit: string; initials: string; color: string; }

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideDynamicIcon],
  templateUrl: './app.component.html'
})
export class AppComponent {
  readonly icons = { LayoutDashboard: LucideLayoutDashboard, CalendarDays: LucideCalendarDays, PawPrint: LucidePawPrint, UsersRound: LucideUsersRound, Package: LucidePackage, Scissors: LucideScissors, ShoppingBag: LucideShoppingBag, ChartNoAxesCombined: LucideChartNoAxesCombined, Settings: LucideSettings, Search: LucideSearch, Bell: LucideBell, Plus: LucidePlus, ChevronDown: LucideChevronDown, ChevronLeft: LucideChevronLeft, ChevronRight: LucideChevronRight, MoreHorizontal: LucideMoreHorizontal, ArrowUpRight: LucideArrowUpRight, Clock3: LucideClock3, CircleCheck: LucideCircleCheck, CircleAlert: LucideCircleAlert, Dog: LucideDog, Cat: LucideCat, X: LucideX, Menu: LucideMenu, Sparkles: LucideSparkles, CalendarPlus: LucideCalendarPlus, ArrowRight: LucideArrowRight, Filter: LucideFilter, Download: LucideDownload };
  section = signal<Section>('Visão geral');
  searchTerm = signal('');
  modalOpen = signal(false);
  mobileMenuOpen = signal(false);
  notice = signal('');
  newPet = { owner: '', pet: '', service: 'Banho & tosa', time: '14:30' };
  readonly navigation: { label: Section; icon: LucideIcon }[] = [
    { label: 'Visão geral', icon: LucideLayoutDashboard }, { label: 'Agenda', icon: LucideCalendarDays }, { label: 'Clientes & pets', icon: LucidePawPrint },
    { label: 'Serviços', icon: LucideScissors }, { label: 'Estoque', icon: LucidePackage }, { label: 'Vendas', icon: LucideShoppingBag }, { label: 'Relatórios', icon: LucideChartNoAxesCombined }
  ];
  readonly appointments = signal<Appointment[]>([
    { time: '09:00', name: 'Mariana Costa', pet: 'Luna · Golden Retriever', service: 'Banho completo', color: 'peach', status: 'Concluído' },
    { time: '10:30', name: 'Rafael Mendes', pet: 'Thor · Shih-tzu', service: 'Tosa higiênica', color: 'lilac', status: 'Em andamento' },
    { time: '11:30', name: 'Camila Rocha', pet: 'Mel · Spitz Alemão', service: 'Banho & tosa', color: 'mint', status: 'Confirmado' },
    { time: '14:00', name: 'Lucas Ferreira', pet: 'Pipoca · Poodle', service: 'Tosa na tesoura', color: 'blue', status: 'Confirmado' },
    { time: '15:30', name: 'Fernanda Lima', pet: 'Bob · Labrador', service: 'Banho completo', color: 'peach', status: 'Aguardando' }
  ]);
  readonly clients = signal<Client[]>([
    { name: 'Mariana Costa', pet: 'Luna', breed: 'Golden Retriever', phone: '(11) 99912-3045', lastVisit: 'Hoje, 09:00', initials: 'MC', color: 'peach' },
    { name: 'Rafael Mendes', pet: 'Thor', breed: 'Shih-tzu', phone: '(11) 98876-1234', lastVisit: 'Hoje, 10:30', initials: 'RM', color: 'lilac' },
    { name: 'Camila Rocha', pet: 'Mel', breed: 'Spitz Alemão', phone: '(11) 97765-4321', lastVisit: 'Hoje, 11:30', initials: 'CR', color: 'mint' },
    { name: 'Lucas Ferreira', pet: 'Pipoca', breed: 'Poodle', phone: '(11) 96654-7890', lastVisit: 'Hoje, 14:00', initials: 'LF', color: 'blue' }
  ]);
  readonly filteredClients = computed(() => {
    const query = this.searchTerm().trim().toLocaleLowerCase('pt-BR');
    return this.clients().filter(client => `${client.name} ${client.pet} ${client.breed}`.toLocaleLowerCase('pt-BR').includes(query));
  });
  readonly products = [
    { name: 'Shampoo Neutro Premium', category: 'Higiene & banho', stock: 4, price: 48.9, icon: '🧴' },
    { name: 'Ração Golden Special', category: 'Alimentação', stock: 8, price: 129.9, icon: '🥣' },
    { name: 'Coleira Ajustável P', category: 'Acessórios', stock: 2, price: 35, icon: '🦴' }
  ];
  readonly sales = [
    { label: 'Serviços', amount: 6240, color: 'green', percent: 67 },
    { label: 'Produtos', amount: 2180, color: 'orange', percent: 23 },
    { label: 'Outros', amount: 890, color: 'purple', percent: 10 }
  ];
  setSection(section: Section): void { this.section.set(section); this.mobileMenuOpen.set(false); }
  openAppointment(): void { this.modalOpen.set(true); }
  closeAppointment(): void { this.modalOpen.set(false); }
  saveAppointment(): void {
    const owner = this.newPet.owner.trim();
    const pet = this.newPet.pet.trim();
    if (!owner || !pet) { this.notice.set('Preencha o nome do tutor e do pet.'); return; }
    this.appointments.update(items => [...items, { time: this.newPet.time, name: owner, pet: `${pet} · Novo cliente`, service: this.newPet.service, color: 'mint', status: 'Confirmado' }].sort((a, b) => a.time.localeCompare(b.time)));
    this.notice.set(`Agendamento de ${pet} adicionado à agenda.`);
    this.newPet = { owner: '', pet: '', service: 'Banho & tosa', time: '14:30' };
    this.modalOpen.set(false);
    window.setTimeout(() => this.notice.set(''), 3500);
  }
  formatCurrency(value: number): string { return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); }
}
