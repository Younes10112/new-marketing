import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

//PrimeNG
import { TableModule } from 'primeng/table';
import { MessagesModule } from 'primeng/messages';
import { MessageModule } from 'primeng/message';
import { MenuModule } from 'primeng/menu';
import { FileUploadModule } from 'primeng/fileupload';
import { RadioButtonModule } from 'primeng/radiobutton';
import { CheckboxModule } from 'primeng/checkbox';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { TabViewModule } from 'primeng/tabview';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { CarouselModule } from 'primeng/carousel';
import { CalendarModule } from 'primeng/calendar';
import { MultiSelectModule } from 'primeng/multiselect';
import { DropdownModule } from 'primeng/dropdown';
import { StepsModule } from 'primeng/steps';
import { DialogModule } from 'primeng/dialog';
import { AccordionModule } from 'primeng/accordion';
import { SliderModule } from 'primeng/slider';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { InputMaskModule } from 'primeng/inputmask';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputSwitchModule } from 'primeng/inputswitch';
import { KeyFilterModule } from 'primeng/keyfilter';
import { ToolbarModule } from 'primeng/toolbar';
import { TagModule } from 'primeng/tag';
// others
import { DataView } from 'primeng/dataview';
import { ButtonModule } from 'primeng/button';
import { Tag } from 'primeng/tag';
import { CommonModule } from '@angular/common';
import { Breadcrumb } from 'primeng/breadcrumb';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { PasswordModule } from 'primeng/password';
@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    DataView,
    ButtonModule,
    Tag,
    Breadcrumb,
    Select,
    FormsModule,
    ButtonModule,
    InputTextModule,
    CheckboxModule,
    ToastModule,
    PasswordModule 
    // TableModule,
    // MessagesModule,
    // MessageModule,
    // MenuModule,
    // FileUploadModule,
    // RadioButtonModule,
    // CheckboxModule,
    // SelectButtonModule,
    // ToggleButtonModule,
    // TabViewModule,
    // OverlayPanelModule,
    // CarouselModule,
    // CalendarModule,
    // MultiSelectModule,
    // DropdownModule,
    // StepsModule,
    // DialogModule,
    // AccordionModule,
    // SliderModule,
    // AutoCompleteModule,
    // CardModule,
    // InputTextModule,
    // InputMaskModule,
    // InputNumberModule,
    // InputSwitchModule,
    // KeyFilterModule,
    // ToolbarModule,
    // TagModule,
  ],
  providers: [],
  exports: [
    FormsModule,
    CommonModule,
    DataView,
    ButtonModule,
    Tag,
    Breadcrumb,
    Select,
    InputTextModule,
    CheckboxModule,
    ToastModule,
    PasswordModule
  ],
})
export class SharedModule {}
