<template>
  <div :class="`AccidentCaseSeverityitem ${itemCon?.class}`">
    <span class="text">{{ itemCon.name }}</span>
    <span class="right-text">
      <span class="number">{{ itemCon.number }}</span>
      <span class="unit">{{ itemCon.unit }}</span>
    </span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  itemCon:{
    type:Object,
    default:()=>{}
  }
})
</script>

<style scoped lang="scss">
.AccidentCaseSeverityitem{
  width: 188px;
  height: 48px;
  padding:0 32px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  &.green{
    background: linear-gradient( 0deg, rgba(61,153,129,0) 0%, rgba(169,217,199,0.2) 100%);
    box-shadow: 0px 2px 0px 0px #00FFCC;
    .text{
      color: #00FFCC;
    }
    .right-text{
      .number{
        color: #00FFCC;
      }
    }
  }
  &.purple{
    background: linear-gradient( 0deg, rgba(228,160,255,0) 0%, rgba(228,160,255,0.2) 100%);
    box-shadow: 0px 2px 0px 0px #E4A0FF;
    .text{
      color: #E4A0FF;
    }
    .right-text{
      .number{
        color: #E4A0FF;
      }
    }
  }
  &.orange{
    background: linear-gradient( 0deg, rgba(153,119,61,0) 0%, rgba(217,199,169,0.2) 100%);
    box-shadow: 0px 2px 0px 0px #FF9900;
    .text{
      color: #FF9900;
    }
    .right-text{
      .number{
        color: #FF9900;
      }
    }
  }
  &.red{
    background: linear-gradient( 0deg, rgba(153,61,61,0) 0%, rgba(217,169,169,0.2) 100%);
    box-shadow: 0px 2px 0px 0px #FF0000;
    .text{
      color: #FF0400;
    }
    .right-text{
      .number{
        color: #FF0400;
      }
    }
  }
  .text{
    font-family: Microsoft YaHei, Microsoft YaHei;
    font-weight: 400;
    font-size: 14px;
    
    line-height: 20px;
    text-align: center;
    font-style: normal;
    text-transform: none;
  }
  .right-text{
    >span{
      display: inline-block;
      vertical-align: middle;
    }
    .number{
      font-family: DIN Alternate, DIN Alternate;
      font-weight: bold;
      font-size: 22px;
      
      text-align: center;
      font-style: normal;
      text-transform: none;
    }
    .unit{
      font-family: Microsoft YaHei, Microsoft YaHei;
      font-weight: 400;
      font-size: 12px;
      color: #25B7E8;
      text-align: left;
      font-style: normal;
      text-transform: none;
      padding-left: 5px;
    }
  }
}
</style>
